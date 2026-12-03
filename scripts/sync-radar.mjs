// Zero-dependency live commit tracker for xai-org/x-algorithm
// Uses blobless shallow git clone (zero API rate-limit / token issues in GitHub Actions)
// to extract real commit diffs, classify affected ranking/safety modules,
// and write data/radar.json, docs/data/radar.json, and CHANGELOG.md.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const UPSTREAM = "xai-org/x-algorithm";
const UPSTREAM_GIT = `https://github.com/${UPSTREAM}.git`;
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const MAX_COMMITS = Number(process.env.RADAR_COMMITS || 12);

const MODULE_RULES = [
  {
    id: "abuse-dedup",
    test: (f) => /abuse-enforcement|dedup_cache|content_dedup|reply_spam|spam/i.test(f),
    en: "Anti-Spam & Dedup Enforcement",
    zh: "反垃圾与去重拦截",
    impactEn: "Tightens duplicate/spam detection caches and abuse decision pipelines.",
    impactZh: "收紧重复文案/刷屏缓存与滥用判定链路，模板化或高频重复互动更易被拦截。",
  },
  {
    id: "invited-reply",
    test: (f) => /invited_reply|reply_ranking|reply\.rs/i.test(f),
    en: "Reply Ranking & Invited Replies",
    zh: "回复排序与受邀回复权重",
    impactEn: "Adjusts how replies are scored and how author/invited replies are prioritized.",
    impactZh: "调整评论区回复质量打分与受邀/楼主互动优先级，低质水评更容易沉底。",
  },
  {
    id: "sentiment-safety",
    test: (f) => /negative_sentiment|negativity_demotion|safety|ptos|adult_content|upa\//i.test(f),
    en: "Negative Sentiment & Content Safety",
    zh: "负面情绪降权与内容安全",
    impactEn: "Updates automated negativity labels, demotion multipliers, or safety classifiers.",
    impactZh: "更新负面情绪标签、引战/纯发泄降权系数及内容安全分类器。",
  },
  {
    id: "engagement-hydrator",
    test: (f) => /engagement_counts|author_engagement|immersive_.*engagement|hydrator/i.test(f),
    en: "Author & Post Engagement Signals",
    zh: "作者与帖子互动信号",
    impactEn: "Refines how real-time post/author engagement counts hydrate into the ranker.",
    impactZh: "优化帖子与作者历史互动信号的实时注入，影响冷启动与沉浸流分发。",
  },
  {
    id: "phoenix-model",
    test: (f) => /^phoenix\/|home-mixer\/.*phoenix|vm_ranker|model_config/i.test(f),
    en: "Phoenix Ranking Model",
    zh: "Phoenix 推荐模型核心",
    impactEn: "Updates core transformer ranking pipeline, serving engine, or candidate scoring.",
    impactZh: "更新核心推荐排序模型、推理网关或候选帖打分流程。",
  },
  {
    id: "grox-pipeline",
    test: (f) => /^grox\//i.test(f),
    en: "Grok / Grox Annotation Flows",
    zh: "Grok 内容理解与标注流",
    impactEn: "Modifies LLM-powered post/media understanding and offline/streaming annotation tasks.",
    impactZh: "调整大模型对图文内容的理解、流式标注与特征提取任务。",
  },
  {
    id: "home-mixer",
    test: (f) => /^home-mixer\//i.test(f),
    en: "For You Home Mixer",
    zh: "「为你推荐」主混合器",
    impactEn: "Changes candidate filtering, caching, pagination, or feed assembly in For You.",
    impactZh: "改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。",
  },
];

function git(cwd, args) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    maxBuffer: 50 * 1024 * 1024,
  });
}

async function fetchRepoMeta(fallback) {
  try {
    const res = await fetch(`https://api.github.com/repos/${UPSTREAM}`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "x-algorithm-radar/1.0" },
    });
    if (res.ok) {
      const r = await res.json();
      return {
        stars: r.stargazers_count || fallback.stars || 0,
        forks: r.forks_count || fallback.forks || 0,
        pushedAt: r.pushed_at || fallback.pushedAt || "",
        defaultBranch: r.default_branch || fallback.defaultBranch || "main",
      };
    }
  } catch {}
  return fallback;
}

function parseCommitsFromBareGit(tmpDir, maxCommits) {
  const rawLog = git(tmpDir, [
    "log",
    `-n`,
    String(maxCommits),
    "--format=%H%x1f%aI%x1f%s",
  ]).trim();
  const rows = rawLog ? rawLog.split(/\r?\n/) : [];
  const commits = [];

  for (const row of rows) {
    const [sha, date, message] = row.split("\x1f");
    if (!sha) continue;

    // Name-status (added/modified/deleted) + numstat (additions/deletions)
    const nsRaw = git(tmpDir, ["diff-tree", "--no-commit-id", "--name-status", "-r", "--root", sha]).trim();
    const numRaw = git(tmpDir, ["diff-tree", "--no-commit-id", "--numstat", "-r", "--root", sha]).trim();

    const statusMap = new Map();
    for (const line of nsRaw ? nsRaw.split(/\r?\n/) : []) {
      const parts = line.split("\t");
      const code = (parts[0] || "M")[0];
      const fname = parts[parts.length - 1];
      if (!fname) continue;
      const status = code === "A" ? "added" : code === "D" ? "removed" : "modified";
      statusMap.set(fname, status);
    }

    const files = [];
    let totalAdd = 0;
    let totalDel = 0;
    for (const line of numRaw ? numRaw.split(/\r?\n/) : []) {
      const parts = line.split("\t");
      if (parts.length < 3) continue;
      const add = parts[0] === "-" ? 0 : Number(parts[0]) || 0;
      const del = parts[1] === "-" ? 0 : Number(parts[1]) || 0;
      const fname = parts.slice(2).join("\t");
      totalAdd += add;
      totalDel += del;
      files.push({
        filename: fname,
        status: statusMap.get(fname) || "modified",
        additions: add,
        deletions: del,
      });
    }

    commits.push({
      sha,
      shortSha: sha.slice(0, 8),
      date: date || "",
      message: message || "",
      url: `https://github.com/${UPSTREAM}/commit/${sha}`,
      fileCount: files.length,
      additions: totalAdd,
      deletions: totalDel,
      signals: classifyCommit(files),
      notableFiles: notableFiles(files),
    });
  }
  return commits;
}

function classifyCommit(files) {
  const matched = [];
  const seen = new Set();
  for (const rule of MODULE_RULES) {
    const hits = files.filter((f) => rule.test(f.filename));
    if (hits.length && !seen.has(rule.id)) {
      seen.add(rule.id);
      matched.push({
        id: rule.id,
        en: rule.en,
        zh: rule.zh,
        impactEn: rule.impactEn,
        impactZh: rule.impactZh,
        fileCount: hits.length,
        sampleFiles: hits.slice(0, 4).map((h) => h.filename),
      });
    }
  }
  return matched;
}

function notableFiles(files) {
  const score = (f) => {
    let s = (f.additions || 0) + (f.deletions || 0);
    if (/dedup|invited_reply|negative_sentiment|negativity|reply_spam|reply_ranking|author_engagement|immersive|new_user_min|safety/i.test(f.filename)) s += 10000;
    if (f.status === "added") s += 500;
    if (/Cargo\.lock|test/i.test(f.filename)) s -= 4000;
    return s;
  };
  return [...files]
    .sort((a, b) => score(b) - score(a))
    .slice(0, 12)
    .map((f) => ({
      path: f.filename,
      status: f.status,
      additions: f.additions || 0,
      deletions: f.deletions || 0,
    }));
}

function renderChangelog(radar) {
  const lines = [
    "# X Algorithm Radar — Live Commit Changelog",
    "",
    `> Auto-tracked from [\`${UPSTREAM}\`](https://github.com/${UPSTREAM}) (${radar.repo.stars.toLocaleString()} ★). Last synced: \`${radar.syncedAt}\`.`,
    "> Because upstream publishes every sync with the same generic commit message (`Open-source X Recommendation Algorithm`), this changelog breaks down **which ranking, reply, dedup, and safety files actually changed**.",
    "",
  ];
  for (const c of radar.commits) {
    lines.push(`## ${c.date.slice(0, 10)} · [\`${c.shortSha}\`](${c.url}) (+${c.additions} / -${c.deletions} across ${c.fileCount} files)`);
    lines.push("");
    if (c.signals.length) {
      lines.push("**Signals / 核心变动模块：**");
      for (const s of c.signals) {
        lines.push(`- **${s.en} (${s.zh})** — ${s.fileCount} files: ${s.impactEn} / ${s.impactZh}`);
      }
      lines.push("");
    }
    if (c.notableFiles.length) {
      lines.push("**Key Files / 关键文件：**");
      for (const f of c.notableFiles.slice(0, 8)) {
        const badge = f.status === "added" ? "NEW" : f.status === "removed" ? "DEL" : "MOD";
        lines.push(`- \`[${badge}]\` \`${f.path}\` (+${f.additions}/-${f.deletions})`);
      }
      lines.push("");
    }
  }
  return lines.join("\n");
}

async function main() {
  const radarPath = path.join(ROOT, "data", "radar.json");
  let prev = null;
  if (fs.existsSync(radarPath)) {
    try { prev = JSON.parse(fs.readFileSync(radarPath, "utf8")); } catch {}
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "x-algo-radar-"));
  let commits = [];
  try {
    // Shallow clone + partial blobless filter gives exact commit diff trees with zero GitHub API quota cost
    git(tmpDir, ["clone", "--bare", "--depth", String(MAX_COMMITS + 2), UPSTREAM_GIT, "."]);
    commits = parseCommitsFromBareGit(tmpDir, MAX_COMMITS);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  const fallbackRepo = prev?.repo || { stars: 0, forks: 0, pushedAt: commits[0]?.date || "", defaultBranch: "main" };
  const repoMeta = await fetchRepoMeta(fallbackRepo);

  const sameCommits =
    prev &&
    Array.isArray(prev.commits) &&
    prev.commits.length === commits.length &&
    prev.commits.every((p, idx) => p.sha === commits[idx].sha && p.fileCount === commits[idx].fileCount);

  const radar = {
    schemaVersion: 1,
    upstream: UPSTREAM,
    syncedAt: sameCommits && prev.syncedAt ? prev.syncedAt : new Date().toISOString(),
    repo: {
      stars: sameCommits && prev.repo ? prev.repo.stars : repoMeta.stars,
      forks: sameCommits && prev.repo ? prev.repo.forks : repoMeta.forks,
      pushedAt: repoMeta.pushedAt || commits[0]?.date || "",
      defaultBranch: repoMeta.defaultBranch || "main",
    },
    commits,
  };

  const jsonStr = JSON.stringify(radar, null, 2) + "\n";
  fs.mkdirSync(path.join(ROOT, "data"), { recursive: true });
  fs.mkdirSync(path.join(ROOT, "docs", "data"), { recursive: true });
  fs.writeFileSync(radarPath, jsonStr, "utf8");
  fs.writeFileSync(path.join(ROOT, "docs", "data", "radar.json"), jsonStr, "utf8");
  fs.writeFileSync(path.join(ROOT, "CHANGELOG.md"), renderChangelog(radar), "utf8");

  console.log(`RADAR_SYNC_OK commits=${commits.length} latest=${commits[0]?.shortSha} (${commits[0]?.date?.slice(0, 10)}) stars=${radar.repo.stars} unchanged=${Boolean(sameCommits)}`);
}

main().catch((e) => {
  console.error("RADAR_SYNC_ERR:", e.message || e);
  process.exit(1);
});
