// Pure local, zero-dependency Pre-Flight Linter for X posts & replies (EN + ZH)
// Checks are grounded in publicly visible signals in xai-org/x-algorithm and creator best practices.

const EN_SLOP_RE = /\b(great\s+point|thanks\s+for\s+sharing|game[\s-]?changer|delve\s+into|in\s+today'?s\s+fast[\s-]?paced|unlock\s+the\s+power|let'?s\s+dive\s+in|couldn'?t\s+agree\s+more|spot\s+on|this\s+is\s+huge|truly\s+insightful|food\s+for\s+thought)\b/gi;
const ZH_SLOP_RE = /(感谢分享|一针见血|引人深思|耐人寻味|归根结底|总而言之|综上所述|深以为然|所言极是|底层逻辑|双向奔赴|不可否认|赋能|抓手|闭环思维|深有同感[！!]?)/g;
const NEGATIVITY_EN_RE = /\b(idiot|stupid|moron|trash|garbage|scam|fraud|pathetic|loser|shut\s+up|clown|braindead|worthless)\b/gi;
const NEGATIVITY_ZH_RE = /(傻逼|脑残|智障|垃圾玩意|全是骗子|割韭菜的狗|滚出去|闭嘴吧|弱智|煞笔|纯纯智商税)/g;
const BAIT_RE = /(互关|互粉|必回关|求关注|扣\s*1\s*领|f4f|follow\s*4\s*follow|follow\s*back|drop\s+your\s+handle|gm\s+fam)/gi;
const URL_RE = /https?:\/\/[^\s)]+/gi;
const HASHTAG_RE = /[#＃][^\s#＃]+/g;
const MENTION_RE = /@[A-Za-z0-9_]{1,15}/g;
const EMOJI_RE = /\p{Extended_Pictographic}/gu;

export function lintDraft(rawText, opts = {}) {
  const text = String(rawText || "").trim();
  const mode = opts.mode === "reply" ? "reply" : "post";
  if (!text) {
    return {
      score: 0,
      grade: "—",
      mode,
      stats: { chars: 0, lines: 0, urls: 0, hashtags: 0, mentions: 0, emojis: 0 },
      issues: [],
      passes: [],
    };
  }

  const lines = text.split(/\r?\n/);
  const nonEmptyLines = lines.filter((l) => l.trim().length > 0);
  const urls = text.match(URL_RE) || [];
  const externalUrls = urls.filter((u) => !/^https?:\/\/(x\.com|twitter\.com)\//i.test(u));
  const hashtags = text.match(HASHTAG_RE) || [];
  const mentions = text.match(MENTION_RE) || [];
  const emojis = text.match(EMOJI_RE) || [];
  const isZh = (text.match(/[\u4e00-\u9fff]/g) || []).length >= 4;

  let score = 100;
  const issues = [];
  const passes = [];

  const addIssue = (severity, weight, code, enTitle, zhTitle, enFix, zhFix, matches = []) => {
    score -= weight;
    issues.push({ severity, weight, code, enTitle, zhTitle, enFix, zhFix, matches: [...new Set(matches)].slice(0, 6) });
  };
  const addPass = (code, enText, zhText) => passes.push({ code, enText, zhText });

  // 1. External link check (main posts)
  if (mode === "post" && externalUrls.length > 0) {
    addIssue(
      "high", 18, "EXTERNAL_LINK",
      `External link in main post (${externalUrls.length})`,
      `主帖正文直接带外链（${externalUrls.length} 个）`,
      "Posts sending users off-platform often receive weaker initial reach. Keep the main post native and place the link in your first self-reply.",
      "把用户导离 X 的外链主帖通常冷启动分发偏弱，建议主帖先讲完核心价值，把链接放在首条自评里。",
      externalUrls
    );
  } else if (mode === "post") {
    addPass("NO_EXT_LINK", "No off-platform link in main post body", "主帖正文无外链导流，利于原生冷启动");
  }

  // 2. Negative sentiment / hostility check (x-algorithm negativity_demotion & negative sentiment label)
  const negHits = [...(text.match(NEGATIVITY_EN_RE) || []), ...(text.match(NEGATIVITY_ZH_RE) || [])];
  if (negHits.length > 0) {
    addIssue(
      "high", Math.min(28, 16 + negHits.length * 6), "NEGATIVITY",
      `Hostile / negative-sentiment wording (${negHits.length})`,
      `命中负面情绪/攻击性措辞（${negHits.length} 处）`,
      "x-algorithm includes explicit negativity demotion (`negativity_demotion.rs` / `task_apply_negative_sentiment_label.py`). Critique ideas with evidence rather than insults.",
      "开源算法已上线负面情绪标签与降权（`negativity_demotion.rs`），吐槽建议摆事实和细节，避免纯人身攻击或情绪宣泄。",
      negHits
    );
  } else {
    addPass("CLEAN_TONE", "No hostile or rage-bait wording detected", "无明显攻击性或纯负面宣泄词");
  }

  // 3. AI Slop / Template Cliché check
  const slopHits = [...(text.match(EN_SLOP_RE) || []), ...(text.match(ZH_SLOP_RE) || [])];
  if (slopHits.length > 0) {
    addIssue(
      "high", Math.min(26, 12 + slopHits.length * 7), "AI_SLOP",
      `AI cliché / template phrases (${slopHits.length})`,
      `检测到常见 AI 模板腔/套话（${slopHits.length} 处）`,
      "Generic praise and buzzwords trigger reader scroll-past and lower reply quality signals. Replace with one concrete detail or personal take.",
      "套话极易被读者一眼划走并拉低回复质量分，建议删掉客套前缀，直接给一个具体细节或真实观点。",
      slopHits
    );
  } else {
    addPass("NO_AI_SLOP", "No obvious AI template clichés detected", "未检测到常见 AI 模板腔与公号套话");
  }

  // 4. Engagement bait / f4f spam signal
  const baitHits = text.match(BAIT_RE) || [];
  if (baitHits.length > 0) {
    addIssue(
      "high", 24, "ENGAGEMENT_BAIT",
      "Follow-for-follow / engagement bait pattern",
      "命中互关/诱导互动特征词",
      "Engagement-bait phrases correlate heavily with spam/abuse enforcement filters. Remove f4f wording.",
      "拉互关、扣 1 引流类话术极易命中反垃圾策略与账号降权，建议直接移除。",
      baitHits
    );
  }

  // 5. Hashtag stacking
  if (hashtags.length >= 2 || (mode === "reply" && hashtags.length >= 1)) {
    addIssue(
      "med", Math.min(18, hashtags.length * 7), "HASHTAG_STUFF",
      `Too many hashtags (${hashtags.length})`,
      `话题 # 标签偏多（${hashtags.length} 个）`,
      "X's neural search/ranking no longer rewards hashtag stuffing, and replies with hashtags look automated. Keep hashtags to 0 (or at most 1 on main posts).",
      "X 推荐现已靠语义理解而非标签匹配，堆砌 # 标签（尤其在评论区）很像营销号，建议保留 0 个。",
      hashtags
    );
  } else {
    addPass("CLEAN_TAGS", "Clean hashtag usage (0–1)", "话题标签克制，无堆砌感");
  }

  // 6. Mention overload
  if (mentions.length >= (mode === "reply" ? 3 : 4)) {
    addIssue(
      "med", 12, "MENTION_SPAM",
      `Excessive @mentions (${mentions.length})`,
      `@提及账号过多（${mentions.length} 个）`,
      "Tagging many accounts in one post or reply looks like cold spam and lowers author trust signals.",
      "单条内连续 @ 多个账号容易触发垃圾通知过滤，建议只留最相关的 1–2 个。",
      mentions
    );
  }

  // 7. Emoji & punctuation spam
  if (emojis.length >= (mode === "reply" ? 3 : 5) || /[！!]{3,}/.test(text)) {
    addIssue(
      "low", 8, "EMOJI_OVERLOAD",
      `Heavy emoji or exclamation density (${emojis.length} emojis)`,
      `表情或感叹号偏密（${emojis.length} 个表情）`,
      "Dense emojis/exclamation marks scream marketing copy. Dial back to 0–1 natural emojis.",
      "密集表情和连环感叹号会放大广告/AI 味，建议压到 0–1 个。",
      emojis.slice(0, 5)
    );
  }

  // 8. Readability / Wall of Text (main post) or Reply bloat
  if (mode === "post" && text.length >= 140 && nonEmptyLines.length === 1) {
    addIssue(
      "med", 12, "WALL_OF_TEXT",
      "Wall of text without paragraph breaks",
      "超过 140 字却挤成一整段，缺少空行分段",
      "On mobile timelines, unbroken blocks lower dwell time and expansion clicks. Split into 2–4 short scannable paragraphs.",
      "手机端信息流里大段无空行极易被直接划过，建议按观点拆成 2–4 个短段并留空行。",
      []
    );
  } else if (mode === "post" && text.length >= 80 && nonEmptyLines.length >= 2) {
    addPass("READABILITY", "Scannable multi-paragraph layout", "分段清晰，移动端扫读体验良好");
  }

  if (mode === "reply") {
    const cleanLen = text.replace(/@\w+|https?:\/\/\S+/g, "").trim().length;
    if (cleanLen > (isZh ? 80 : 240)) {
      addIssue(
        "low", 8, "REPLY_TOO_LONG",
        `Reply is quite long (${cleanLen} chars)`,
        `回复偏长（${cleanLen} 字）`,
        "Short, punchy replies that hook onto one specific detail get more author likes and thread replies than mini-essays.",
        "评论区像真人随口接一句（短/中句）往往比长篇大论更容易被楼主接话或点赞。",
        []
      );
    }
    if (isZh && cleanLen <= 6 && /^(?:别|不要|少|拉倒|算了|省省)/.test(text.replace(/[\s\p{P}]/gu, ""))) {
      addIssue(
        "med", 10, "ABRUPT_CMD",
        "Abrupt imperative micro-reply",
        "极短无主语命令句，容易显得在呛人",
        "A 3–6 char imperative snippet without context can feel dismissive or hostile. Add a brief concrete cue.",
        "4–6 字的「别XX了」脱离上下文容易让读者误以为在呛人，建议补半句具体语境。",
        [text]
      );
    }
  }

  // 9. Simple internal repetition check (dedup_cache awareness)
  const words = isZh
    ? [...new Set((text.match(/[\u4e00-\u9fff]{2,3}/g) || []))]
    : text.toLowerCase().split(/\s+/).filter((w) => w.length >= 4);
  if (!isZh && words.length >= 12) {
    const freq = {};
    for (const w of words) freq[w] = (freq[w] || 0) + 1;
    const repeated = Object.entries(freq).filter(([, c]) => c >= 4).map(([w]) => w);
    if (repeated.length) {
      addIssue(
        "low", 8, "WORD_REPETITION",
        `High internal word repetition (${repeated.join(", ")})`,
        `同一实词重复次数过高（${repeated.join(", ")}）`,
        "Vary phrasing to avoid triggering content deduplication heuristics (`dedup_cache.rs`).",
        "同一词反复堆叠既影响观感也容易触发去重特征，建议换词精简。",
        repeated
      );
    }
  }

  score = Math.max(0, Math.min(100, score));
  const grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 55 ? "C" : "D";

  return {
    score,
    grade,
    mode,
    stats: {
      chars: text.length,
      lines: nonEmptyLines.length,
      urls: urls.length,
      hashtags: hashtags.length,
      mentions: mentions.length,
      emojis: emojis.length,
    },
    issues,
    passes,
  };
}
