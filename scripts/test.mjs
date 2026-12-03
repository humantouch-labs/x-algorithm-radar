import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { lintDraft } from "../lib/linter.mjs";

// 1. Clean native post should score A (90+)
const cleanPost = lintDraft(
  "Switched my scheduled polling agents to event triggers.\n\nCut idle API runs by 90% and shaved half the latency off every alert.",
  { mode: "post" }
);
assert.ok(cleanPost.score >= 95, `Expected clean post >=95, got ${cleanPost.score}`);

// 2. Spammy post with external link, clichés, hashtags, and hostility should score low
const badPost = lintDraft(
  "Great point! Thanks for sharing this game-changer 🚀🚀🚀 https://example.com #AI #SaaS #Growth f4f idiot",
  { mode: "post" }
);
assert.ok(badPost.score <= 40, `Expected bad post <=40, got ${badPost.score}`);
assert.ok(badPost.issues.some((i) => i.code === "EXTERNAL_LINK"));
assert.ok(badPost.issues.some((i) => i.code === "AI_SLOP"));
assert.ok(badPost.issues.some((i) => i.code === "NEGATIVITY"));
assert.ok(badPost.issues.some((i) => i.code === "ENGAGEMENT_BAIT"));

// 3. Chinese abrupt imperative micro-reply should be flagged
const abruptZh = lintDraft("别硬扛了", { mode: "reply" });
assert.ok(abruptZh.issues.some((i) => i.code === "ABRUPT_CMD"));

// 4. Clean Chinese reply should pass cleanly
const cleanZh = lintDraft("刚测完，确实省了不少接口费", { mode: "reply" });
assert.equal(cleanZh.issues.length, 0);
assert.equal(cleanZh.score, 100);

// 5. Verify radar.json and docs mirror structure
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const radar = JSON.parse(fs.readFileSync(path.join(root, "data", "radar.json"), "utf8"));
const docsRadar = JSON.parse(fs.readFileSync(path.join(root, "docs", "data", "radar.json"), "utf8"));
assert.equal(radar.upstream, "xai-org/x-algorithm");
assert.ok(Array.isArray(radar.commits) && radar.commits.length >= 5, "Expected >=5 real commits");
assert.equal(radar.commits[0].sha, docsRadar.commits[0].sha, "docs/data/radar.json out of sync");
assert.ok(fs.existsSync(path.join(root, "CHANGELOG.md")), "CHANGELOG.md missing");

console.log("ALL_TESTS_PASSED", { cleanPost: cleanPost.score, badPost: badPost.score, commits: radar.commits.length });
