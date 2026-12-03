# X Algorithm Radar

> **Automated commit diff radar for [`xai-org/x-algorithm`](https://github.com/xai-org/x-algorithm) + 100% browser-local Pre-Flight Post & Reply Linter (EN / 中文).**

[![Live Web App](https://img.shields.io/badge/Live_Demo-GitHub_Pages-1D9BF0?style=flat-square)](https://humantouch-labs.github.io/x-algorithm-radar/)
[![License: MIT](https://img.shields.io/badge/License-MIT-1F7A4C?style=flat-square)](./LICENSE)
[![Auto-Sync](https://img.shields.io/badge/Radar_Sync-Every_6h-black?style=flat-square)](./.github/workflows/radar-sync.yml)

English | [简体中文](./README.zh-CN.md)

---

## Why This Exists

Every time xAI updates [`xai-org/x-algorithm`](https://github.com/xai-org/x-algorithm) (34.5K+ ★), **every commit ships with the exact same generic message**:

```text
f8902ae4  2026-12-03  Open-source X Recommendation Algorithm  (134 files, +9,486 / -1,911)
134239eb  2026-12-02  Open-source X Recommendation Algorithm  (108 files, +5,787 / -625)
52d45989  2026-11-25  Open-source X Recommendation Algorithm  ( 50 files, +4,386 / -118)
```

Creators and builders have to dig through hundreds of Rust & Python files just to figure out whether **dedup caches**, **negative sentiment demotion**, **reply ranking**, or **author engagement hydrators** changed.

**X Algorithm Radar** solves two problems with zero bloat and zero automation risk:
1. **Live Algorithm Radar (GitHub Actions every 6 hours)**: Automatically pulls upstream commit diffs, classifies touched ranking/safety subsystems, and updates [`CHANGELOG.md`](./CHANGELOG.md) + [`data/radar.json`](./data/radar.json).
2. **Pre-Flight Draft Linter (Web App + Zero-Dependency CLI)**: Runs 100% locally on your X post or reply draft (EN & ZH) before you hit Post—flagging off-platform links, hostility/negativity signals, AI cliché templates, engagement bait, hashtag stuffing, and mobile walls of text.

---

## Recent Real Upstream Signals

| Date | Upstream Commit | Key Modules Touched | Creator Takeaway |
| --- | --- | --- | --- |
| **2026-12-03** | [`f8902ae4`](https://github.com/xai-org/x-algorithm/commit/f8902ae4) | `abuse-enforcement-service/dedup_cache.rs` (+473), `invited_reply.rs`, `immersive_author_engagement_counts_hydrator.rs` | Dedup caching and invited-reply enforcement expanded; immersive feed engagement hydration added. |
| **2026-12-02** | [`134239eb`](https://github.com/xai-org/x-algorithm/commit/134239eb) | `task_apply_negative_sentiment_label.py`, `author_engagement_counts_hydrator.rs`, `reply_spam/` | Explicit negative sentiment labeling + author engagement hydration wired deeper into ranking. |
| **2026-11-25** | [`52d45989`](https://github.com/xai-org/x-algorithm/commit/52d45989) | `phoenix/xai-recsys-engine`, `under_the_hood_setting_query_hydrator.rs` | Phoenix serving engine and cached-post hydrator updates. |

See full auto-generated history in [`CHANGELOG.md`](./CHANGELOG.md).

---

## Quick Start

### 1. Use Online (Zero Install, 100% Browser-Local)
Open the interactive web app: **[humantouch-labs.github.io/x-algorithm-radar](https://humantouch-labs.github.io/x-algorithm-radar/)**

### 2. Run the CLI Linter Locally (Node.js 18+, Zero Dependencies)
```bash
git clone https://github.com/humantouch-labs/x-algorithm-radar.git
cd x-algorithm-radar

# Lint a main post
node bin/x-lint.mjs --post "Switched my polling agents to event triggers.\n\nCut idle API runs by 90%."

# Lint a reply (supports EN & ZH)
node bin/x-lint.mjs --reply "Great point! Thanks for sharing this game-changer 🚀"

# JSON output for CI or editor hooks
node bin/x-lint.mjs --json --file draft.txt
```

### 3. Sync Latest Upstream Diffs Manually
```bash
npm run sync
npm test
```

---

## Strict White-Hat Principles
- **Zero X automation**: This repository does not automate clicks, replies, follows, or scraping.
- **Zero telemetry / zero upload**: The web linter and CLI process your text strictly in-memory on your own machine.
- **Real upstream sources only**: Every diff links directly to `github.com/xai-org/x-algorithm`.

---

## Maintainer
Maintained by **[Human Touch Labs](https://github.com/humantouch-labs)** — makers of [Lanzhushou (蓝助手)](https://lanzhushou.com). Licensed under [MIT](./LICENSE).
