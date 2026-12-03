# X Algorithm Radar · X 开源算法变动雷达 & 发布前体检器

> **每 6 小时自动追踪 [`xai-org/x-algorithm`](https://github.com/xai-org/x-algorithm) 源码 Diff 变动 + 100% 纯本地运行的发帖/回复体检工具（中英双语）。**

[![在线使用](https://img.shields.io/badge/在线体验-GitHub_Pages-1D9BF0?style=flat-square)](https://humantouch-labs.github.io/x-algorithm-radar/)
[![MIT 协议](https://img.shields.io/badge/License-MIT-1F7A4C?style=flat-square)](./LICENSE)

[English](./README.md) | 简体中文

---

## 为什么要做这个工具？

xAI 开源的 X 推荐算法仓库 [`xai-org/x-algorithm`](https://github.com/xai-org/x-algorithm) 已经有 3.4 万+ Star，但**每一次代码更新的提交说明永远只有同一句话**：

```text
f8902ae4  2026-12-03  Open-source X Recommendation Algorithm  (134 个文件，+9,486 / -1,911)
134239eb  2026-12-02  Open-source X Recommendation Algorithm  (108 个文件，+5,787 / -625)
52d45989  2026-11-25  Open-source X Recommendation Algorithm  ( 50 个文件，+4,386 / -118)
```

普通创作者根本没精力每次去翻一百多个 Rust 和 Python 文件，判断究竟是**去重缓存、负面情绪降权、回复排序，还是作者互动信号**改了。

**X Algorithm Radar** 做两件纯粹白帽的事：
1. **自动算法变动雷达**：通过 GitHub Actions 每 6 小时自动拉取上游 Diff，按反垃圾/去重、负面情绪、回复排序、Phoenix 模型、互动信号等模块拆成中英双语人话清单，同步更新 [`CHANGELOG.md`](./CHANGELOG.md) 和在线页面。
2. **发帖 / 回复发布前体检器（在线网页 + 零依赖 CLI）**：纯浏览器本地计算、零数据上传。发帖前粘贴草稿即可给出 0–100 分健康度与扣分明细（主帖外链预警、负面攻击词预警、中英文 AI 模板腔标红、互关引流风险、标签堆砌、移动端段落可读性）。

---

## 最近实盘追踪到的关键上游变动

| 日期 | 上游提交 | 变动核心文件 | 对 X 创作者的实际影响 |
| --- | --- | --- | --- |
| **2026-12-03** | [`f8902ae4`](https://github.com/xai-org/x-algorithm/commit/f8902ae4) | `abuse-enforcement-service/dedup_cache.rs` (+473)、`invited_reply.rs`、`immersive_author_engagement_counts_hydrator.rs` | 强化重复内容去重缓存与受邀回复判定，并新增沉浸流作者/帖子实时互动计数注入。 |
| **2026-12-02** | [`134239eb`](https://github.com/xai-org/x-algorithm/commit/134239eb) | `task_apply_negative_sentiment_label.py`、`author_engagement_counts_hydrator.rs`、`reply_spam/` | 显式负面情绪打标与作者互动信号进一步接入推荐排序。 |
| **2026-11-25** | [`52d45989`](https://github.com/xai-org/x-algorithm/commit/52d45989) | `phoenix/xai-recsys-engine`、`under_the_hood_setting_query_hydrator.rs` | Phoenix 排序推理引擎与候选帖缓存更新。 |

完整变动记录见 [`CHANGELOG.md`](./CHANGELOG.md)。

---

## 快速使用

- **在线打开即用（手机 / 电脑均可，零安装、零上传）**：[humantouch-labs.github.io/x-algorithm-radar](https://humantouch-labs.github.io/x-algorithm-radar/)
- **本地命令行体检（Node.js 18+，0 第三方依赖）**：
```bash
git clone https://github.com/humantouch-labs/x-algorithm-radar.git
cd x-algorithm-radar
node bin/x-lint.mjs --post "你的主帖草稿"
node bin/x-lint.mjs --reply "你的回复草稿"
```

---

## 白帽声明与维护者
本仓库 100% 开源白帽，**不含任何自动化操作、爬虫或账号登录逻辑**，所有草稿体检均在本地内存完成。

由 **[Human Touch Labs](https://github.com/humantouch-labs)**（[蓝助手 lanzhushou.com](https://lanzhushou.com) 团队）维护 · MIT 协议开源。
