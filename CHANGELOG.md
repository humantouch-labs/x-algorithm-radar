# X Algorithm Radar — Live Commit Changelog

> Auto-tracked from [`xai-org/x-algorithm`](https://github.com/xai-org/x-algorithm) (34,575 ★). Last synced: `2026-12-08T18:39:11.628Z`.
> Because upstream publishes every sync with the same generic commit message (`Open-source X Recommendation Algorithm`), this changelog breaks down **which ranking, reply, dedup, and safety files actually changed**.

## 2026-12-08 · [`c0101e4d`](https://github.com/xai-org/x-algorithm/commit/c0101e4d732a6dd950a7eddcb428405a01565365) (+22832 / -8025 across 184 files)

**Signals / 核心变动模块：**
- **Anti-Spam & Dedup Enforcement (反垃圾与去重拦截)** — 7 files: Tightens duplicate/spam detection caches and abuse decision pipelines. / 收紧重复文案/刷屏缓存与滥用判定链路，模板化或高频重复互动更易被拦截。
- **Negative Sentiment & Content Safety (负面情绪降权与内容安全)** — 17 files: Updates automated negativity labels, demotion multipliers, or safety classifiers. / 更新负面情绪标签、引战/纯发泄降权系数及内容安全分类器。
- **Author & Post Engagement Signals (作者与帖子互动信号)** — 7 files: Refines how real-time post/author engagement counts hydrate into the ranker. / 优化帖子与作者历史互动信号的实时注入，影响冷启动与沉浸流分发。
- **Phoenix Ranking Model (Phoenix 推荐模型核心)** — 18 files: Updates core transformer ranking pipeline, serving engine, or candidate scoring. / 更新核心推荐排序模型、推理网关或候选帖打分流程。
- **Grok / Grox Annotation Flows (Grok 内容理解与标注流)** — 3 files: Modifies LLM-powered post/media understanding and offline/streaming annotation tasks. / 调整大模型对图文内容的理解、流式标注与特征提取任务。
- **For You Home Mixer (「为你推荐」主混合器)** — 20 files: Changes candidate filtering, caching, pagination, or feed assembly in For You. / 改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。

**Key Files / 关键文件：**
- `[MOD]` `safety-label-source/dragonfly/invalidator.rs` (+514/-25)
- `[MOD]` `visibility-filtering-client/tweet_safety_label.rs` (+80/-92)
- `[MOD]` `visibility-filtering/rules/safety_level.rs` (+58/-19)
- `[MOD]` `safety-label-source/source.rs` (+58/-9)
- `[MOD]` `safety-label-source/dragonfly/cache.rs` (+53/-0)
- `[MOD]` `safety-label-source/connect.rs` (+39/-10)
- `[MOD]` `safety-label-source/dragonfly/shadow.rs` (+20/-0)
- `[MOD]` `visibility-filtering/get_safety_labels.rs` (+13/-0)

## 2026-12-05 · [`e19d150d`](https://github.com/xai-org/x-algorithm/commit/e19d150d054046b0df526ebd21ac50d818167626) (+8072 / -3286 across 65 files)

**Signals / 核心变动模块：**
- **Anti-Spam & Dedup Enforcement (反垃圾与去重拦截)** — 18 files: Tightens duplicate/spam detection caches and abuse decision pipelines. / 收紧重复文案/刷屏缓存与滥用判定链路，模板化或高频重复互动更易被拦截。
- **Reply Ranking & Invited Replies (回复排序与受邀回复权重)** — 3 files: Adjusts how replies are scored and how author/invited replies are prioritized. / 调整评论区回复质量打分与受邀/楼主互动优先级，低质水评更容易沉底。
- **Negative Sentiment & Content Safety (负面情绪降权与内容安全)** — 12 files: Updates automated negativity labels, demotion multipliers, or safety classifiers. / 更新负面情绪标签、引战/纯发泄降权系数及内容安全分类器。
- **Author & Post Engagement Signals (作者与帖子互动信号)** — 4 files: Refines how real-time post/author engagement counts hydrate into the ranker. / 优化帖子与作者历史互动信号的实时注入，影响冷启动与沉浸流分发。
- **Phoenix Ranking Model (Phoenix 推荐模型核心)** — 3 files: Updates core transformer ranking pipeline, serving engine, or candidate scoring. / 更新核心推荐排序模型、推理网关或候选帖打分流程。
- **For You Home Mixer (「为你推荐」主混合器)** — 13 files: Changes candidate filtering, caching, pagination, or feed assembly in For You. / 改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。

**Key Files / 关键文件：**
- `[MOD]` `safety-label-source/dragonfly.rs` (+92/-2644)
- `[NEW]` `safety-label-source/dragonfly/shadow.rs` (+1392/-0)
- `[NEW]` `safety-label-source/dragonfly/cache.rs` (+819/-0)
- `[NEW]` `safety-label-source/dragonfly/envelope.rs` (+453/-0)
- `[MOD]` `safety-label-source/decode.rs` (+934/-8)
- `[MOD]` `abuse-enforcement-service/service-lib/src/invited_reply.rs` (+777/-93)
- `[NEW]` `safety-label-source/dragonfly/invalidator.rs` (+303/-0)
- `[MOD]` `safety-label-source/remote.rs` (+89/-69)

## 2026-12-04 · [`e7afa63d`](https://github.com/xai-org/x-algorithm/commit/e7afa63da5c74739873b29ba8eda293a731f5d78) (+6277 / -1349 across 83 files)

**Signals / 核心变动模块：**
- **Anti-Spam & Dedup Enforcement (反垃圾与去重拦截)** — 6 files: Tightens duplicate/spam detection caches and abuse decision pipelines. / 收紧重复文案/刷屏缓存与滥用判定链路，模板化或高频重复互动更易被拦截。
- **Negative Sentiment & Content Safety (负面情绪降权与内容安全)** — 2 files: Updates automated negativity labels, demotion multipliers, or safety classifiers. / 更新负面情绪标签、引战/纯发泄降权系数及内容安全分类器。
- **Author & Post Engagement Signals (作者与帖子互动信号)** — 9 files: Refines how real-time post/author engagement counts hydrate into the ranker. / 优化帖子与作者历史互动信号的实时注入，影响冷启动与沉浸流分发。
- **Phoenix Ranking Model (Phoenix 推荐模型核心)** — 32 files: Updates core transformer ranking pipeline, serving engine, or candidate scoring. / 更新核心推荐排序模型、推理网关或候选帖打分流程。
- **Grok / Grox Annotation Flows (Grok 内容理解与标注流)** — 4 files: Modifies LLM-powered post/media understanding and offline/streaming annotation tasks. / 调整大模型对图文内容的理解、流式标注与特征提取任务。
- **For You Home Mixer (「为你推荐」主混合器)** — 26 files: Changes candidate filtering, caching, pagination, or feed assembly in For You. / 改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。

**Key Files / 关键文件：**
- `[MOD]` `abuse-enforcement-service/service-lib/src/safety_checks.rs` (+252/-0)
- `[MOD]` `home-mixer/query_hydrators/immersive_scoring_sequence_query_hydrator.rs` (+1/-2)
- `[MOD]` `abuse-enforcement-service/service-lib/src/safety_audit_tests.rs` (+203/-0)
- `[MOD]` `phoenix/crates/serving/xai-recsys-engine/src/checkpoint_store.rs` (+2047/-107)
- `[NEW]` `phoenix/crates/serving/xai-recsys-engine/src/ocdbt_index.rs` (+880/-0)
- `[NEW]` `phoenix/crates/serving/xai-recsys-engine/src/emb_table_o2.rs` (+671/-0)
- `[NEW]` `phoenix/xrex/utils/aot_precompile_status.py` (+279/-0)
- `[NEW]` `home-mixer/candidate_hydrators/soft_nsfw_label_hydrator.rs` (+273/-0)

## 2026-12-03 · [`f8902ae4`](https://github.com/xai-org/x-algorithm/commit/f8902ae4badffed982cf2fabc7fbbf27123c8a96) (+9486 / -1911 across 134 files)

**Signals / 核心变动模块：**
- **Anti-Spam & Dedup Enforcement (反垃圾与去重拦截)** — 12 files: Tightens duplicate/spam detection caches and abuse decision pipelines. / 收紧重复文案/刷屏缓存与滥用判定链路，模板化或高频重复互动更易被拦截。
- **Reply Ranking & Invited Replies (回复排序与受邀回复权重)** — 3 files: Adjusts how replies are scored and how author/invited replies are prioritized. / 调整评论区回复质量打分与受邀/楼主互动优先级，低质水评更容易沉底。
- **Negative Sentiment & Content Safety (负面情绪降权与内容安全)** — 7 files: Updates automated negativity labels, demotion multipliers, or safety classifiers. / 更新负面情绪标签、引战/纯发泄降权系数及内容安全分类器。
- **Author & Post Engagement Signals (作者与帖子互动信号)** — 8 files: Refines how real-time post/author engagement counts hydrate into the ranker. / 优化帖子与作者历史互动信号的实时注入，影响冷启动与沉浸流分发。
- **Phoenix Ranking Model (Phoenix 推荐模型核心)** — 33 files: Updates core transformer ranking pipeline, serving engine, or candidate scoring. / 更新核心推荐排序模型、推理网关或候选帖打分流程。
- **Grok / Grox Annotation Flows (Grok 内容理解与标注流)** — 2 files: Modifies LLM-powered post/media understanding and offline/streaming annotation tasks. / 调整大模型对图文内容的理解、流式标注与特征提取任务。
- **For You Home Mixer (「为你推荐」主混合器)** — 20 files: Changes candidate filtering, caching, pagination, or feed assembly in For You. / 改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。

**Key Files / 关键文件：**
- `[NEW]` `home-mixer/candidate_hydrators/immersive_post_engagement_counts_hydrator.rs` (+274/-0)
- `[NEW]` `home-mixer/candidate_hydrators/immersive_author_engagement_counts_hydrator.rs` (+244/-0)
- `[MOD]` `abuse-enforcement-service/service-lib/src/dedup_cache.rs` (+473/-46)
- `[MOD]` `home-mixer/clients/author_engagement_counts_client.rs` (+121/-27)
- `[MOD]` `safety-label-source/dragonfly.rs` (+66/-20)
- `[MOD]` `abuse-enforcement-service/service-lib/src/invited_reply.rs` (+70/-4)
- `[MOD]` `visibility-filtering-client/tweet_safety_label.rs` (+45/-25)
- `[MOD]` `safety-label-source/metrics.rs` (+16/-34)

## 2026-12-02 · [`134239eb`](https://github.com/xai-org/x-algorithm/commit/134239ebb5283c0bc824e76800ceb1e2a0a092ec) (+5787 / -625 across 108 files)

**Signals / 核心变动模块：**
- **Anti-Spam & Dedup Enforcement (反垃圾与去重拦截)** — 6 files: Tightens duplicate/spam detection caches and abuse decision pipelines. / 收紧重复文案/刷屏缓存与滥用判定链路，模板化或高频重复互动更易被拦截。
- **Negative Sentiment & Content Safety (负面情绪降权与内容安全)** — 10 files: Updates automated negativity labels, demotion multipliers, or safety classifiers. / 更新负面情绪标签、引战/纯发泄降权系数及内容安全分类器。
- **Author & Post Engagement Signals (作者与帖子互动信号)** — 10 files: Refines how real-time post/author engagement counts hydrate into the ranker. / 优化帖子与作者历史互动信号的实时注入，影响冷启动与沉浸流分发。
- **Phoenix Ranking Model (Phoenix 推荐模型核心)** — 34 files: Updates core transformer ranking pipeline, serving engine, or candidate scoring. / 更新核心推荐排序模型、推理网关或候选帖打分流程。
- **Grok / Grox Annotation Flows (Grok 内容理解与标注流)** — 18 files: Modifies LLM-powered post/media understanding and offline/streaming annotation tasks. / 调整大模型对图文内容的理解、流式标注与特征提取任务。
- **For You Home Mixer (「为你推荐」主混合器)** — 34 files: Changes candidate filtering, caching, pagination, or feed assembly in For You. / 改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。

**Key Files / 关键文件：**
- `[NEW]` `vm-ranker/scoring/content_dedup.rs` (+158/-0)
- `[NEW]` `home-mixer/candidate_hydrators/author_engagement_counts_hydrator.rs` (+150/-0)
- `[NEW]` `vm-ranker/scoring/negativity_demotion.rs` (+140/-0)
- `[NEW]` `home-mixer/clients/author_engagement_counts_client.rs` (+126/-0)
- `[NEW]` `grox/flows/upa/task_apply_negative_sentiment_label.py` (+36/-0)
- `[MOD]` `home-mixer/filters/new_user_min_engagement_filter.rs` (+397/-34)
- `[MOD]` `safety-label-source/decode.rs` (+89/-6)
- `[MOD]` `grox/flows/upa/state_post_safety.py` (+27/-1)

## 2026-11-25 · [`52d45989`](https://github.com/xai-org/x-algorithm/commit/52d45989090e63992ba04e4f6cfccd73bf8cc05c) (+4386 / -118 across 50 files)

**Signals / 核心变动模块：**
- **Reply Ranking & Invited Replies (回复排序与受邀回复权重)** — 1 files: Adjusts how replies are scored and how author/invited replies are prioritized. / 调整评论区回复质量打分与受邀/楼主互动优先级，低质水评更容易沉底。
- **Author & Post Engagement Signals (作者与帖子互动信号)** — 2 files: Refines how real-time post/author engagement counts hydrate into the ranker. / 优化帖子与作者历史互动信号的实时注入，影响冷启动与沉浸流分发。
- **Phoenix Ranking Model (Phoenix 推荐模型核心)** — 34 files: Updates core transformer ranking pipeline, serving engine, or candidate scoring. / 更新核心推荐排序模型、推理网关或候选帖打分流程。
- **Grok / Grox Annotation Flows (Grok 内容理解与标注流)** — 2 files: Modifies LLM-powered post/media understanding and offline/streaming annotation tasks. / 调整大模型对图文内容的理解、流式标注与特征提取任务。
- **For You Home Mixer (「为你推荐」主混合器)** — 14 files: Changes candidate filtering, caching, pagination, or feed assembly in For You. / 改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。

**Key Files / 关键文件：**
- `[NEW]` `phoenix/crates/x-product/xai-user-debias/src/features.rs` (+666/-0)
- `[MOD]` `phoenix/crates/common/xai-recsys/src/util.rs` (+1008/-3)
- `[NEW]` `phoenix/crates/x-product/xai-user-debias/src/model.rs` (+495/-0)
- `[NEW]` `phoenix/crates/x-product/xai-user-debias/src/arrow.rs` (+226/-0)
- `[NEW]` `phoenix/crates/x-product/xai-user-debias/src/lib.rs` (+59/-0)
- `[NEW]` `phoenix/crates/x-product/xai-user-debias/src/error.rs` (+38/-0)
- `[NEW]` `phoenix/crates/x-product/xai-user-debias/Cargo.toml` (+17/-0)
- `[MOD]` `phoenix/xrex/models/recsys_model.py` (+307/-27)

## 2026-11-24 · [`e005f952`](https://github.com/xai-org/x-algorithm/commit/e005f9528e504596f2c024a274d5fb533ce6488a) (+8069 / -160 across 33 files)

**Signals / 核心变动模块：**
- **Anti-Spam & Dedup Enforcement (反垃圾与去重拦截)** — 10 files: Tightens duplicate/spam detection caches and abuse decision pipelines. / 收紧重复文案/刷屏缓存与滥用判定链路，模板化或高频重复互动更易被拦截。
- **Reply Ranking & Invited Replies (回复排序与受邀回复权重)** — 2 files: Adjusts how replies are scored and how author/invited replies are prioritized. / 调整评论区回复质量打分与受邀/楼主互动优先级，低质水评更容易沉底。
- **Negative Sentiment & Content Safety (负面情绪降权与内容安全)** — 2 files: Updates automated negativity labels, demotion multipliers, or safety classifiers. / 更新负面情绪标签、引战/纯发泄降权系数及内容安全分类器。
- **Phoenix Ranking Model (Phoenix 推荐模型核心)** — 13 files: Updates core transformer ranking pipeline, serving engine, or candidate scoring. / 更新核心推荐排序模型、推理网关或候选帖打分流程。
- **Grok / Grox Annotation Flows (Grok 内容理解与标注流)** — 3 files: Modifies LLM-powered post/media understanding and offline/streaming annotation tasks. / 调整大模型对图文内容的理解、流式标注与特征提取任务。
- **For You Home Mixer (「为你推荐」主混合器)** — 8 files: Changes candidate filtering, caching, pagination, or feed assembly in For You. / 改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。

**Key Files / 关键文件：**
- `[NEW]` `abuse-enforcement-service/service-lib/src/invited_reply.rs` (+385/-0)
- `[MOD]` `abuse-enforcement-service/service-lib/src/safety_checks.rs` (+133/-4)
- `[NEW]` `abuse-enforcement-service/service-lib/src/invited_reply_path_tests.rs` (+268/-0)
- `[NEW]` `phoenix/crates/serving/xai-recsys-engine/src/checkpoint_gateway.rs` (+2179/-0)
- `[NEW]` `phoenix/crates/serving/xai-recsys-engine/src/checkpoint_policy.rs` (+1585/-0)
- `[NEW]` `home-mixer/sources/popular_video_source.rs` (+64/-0)
- `[MOD]` `phoenix/xrex/data/rust_kafka_recsys.py` (+171/-20)
- `[MOD]` `phoenix/crates/serving/xai-recsys-engine/src/bin/checkpoint_server.rs` (+130/-47)

## 2026-11-21 · [`269340ce`](https://github.com/xai-org/x-algorithm/commit/269340ce2eb8ca785bafa4f2c17a2e8b752bccd3) (+2575 / -321 across 58 files)

**Signals / 核心变动模块：**
- **Anti-Spam & Dedup Enforcement (反垃圾与去重拦截)** — 10 files: Tightens duplicate/spam detection caches and abuse decision pipelines. / 收紧重复文案/刷屏缓存与滥用判定链路，模板化或高频重复互动更易被拦截。
- **Negative Sentiment & Content Safety (负面情绪降权与内容安全)** — 4 files: Updates automated negativity labels, demotion multipliers, or safety classifiers. / 更新负面情绪标签、引战/纯发泄降权系数及内容安全分类器。
- **Author & Post Engagement Signals (作者与帖子互动信号)** — 3 files: Refines how real-time post/author engagement counts hydrate into the ranker. / 优化帖子与作者历史互动信号的实时注入，影响冷启动与沉浸流分发。
- **Phoenix Ranking Model (Phoenix 推荐模型核心)** — 22 files: Updates core transformer ranking pipeline, serving engine, or candidate scoring. / 更新核心推荐排序模型、推理网关或候选帖打分流程。
- **Grok / Grox Annotation Flows (Grok 内容理解与标注流)** — 4 files: Modifies LLM-powered post/media understanding and offline/streaming annotation tasks. / 调整大模型对图文内容的理解、流式标注与特征提取任务。
- **For You Home Mixer (「为你推荐」主混合器)** — 12 files: Changes candidate filtering, caching, pagination, or feed assembly in For You. / 改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。

**Key Files / 关键文件：**
- `[MOD]` `grox/flows/ptos/task_write_safety_post_annotations_result_sink.py` (+27/-12)
- `[MOD]` `abuse-enforcement-service/service-lib/src/safety_audit_tests.rs` (+1/-1)
- `[NEW]` `phoenix/xrex/models/recsys_overarch_model.py` (+263/-0)
- `[NEW]` `phoenix-rankall/src/processor/sid_popular_video_processor.rs` (+167/-0)
- `[NEW]` `phoenix/xrex/data/recsys/teacher_distill.py` (+88/-0)
- `[NEW]` `phoenix/xrex/models/recsys_overarch.py` (+52/-0)
- `[NEW]` `phoenix/xrex/models/recsys_distillation_loss.py` (+46/-0)
- `[NEW]` `home-mixer/query_hydrators/under_the_hood_setting_query_hydrator.rs` (+35/-0)

## 2026-11-20 · [`ed78e064`](https://github.com/xai-org/x-algorithm/commit/ed78e0645cfafcd026cfc1fd0da964f630533334) (+2191 / -310 across 49 files)

**Signals / 核心变动模块：**
- **Anti-Spam & Dedup Enforcement (反垃圾与去重拦截)** — 9 files: Tightens duplicate/spam detection caches and abuse decision pipelines. / 收紧重复文案/刷屏缓存与滥用判定链路，模板化或高频重复互动更易被拦截。
- **Negative Sentiment & Content Safety (负面情绪降权与内容安全)** — 1 files: Updates automated negativity labels, demotion multipliers, or safety classifiers. / 更新负面情绪标签、引战/纯发泄降权系数及内容安全分类器。
- **Phoenix Ranking Model (Phoenix 推荐模型核心)** — 23 files: Updates core transformer ranking pipeline, serving engine, or candidate scoring. / 更新核心推荐排序模型、推理网关或候选帖打分流程。
- **Grok / Grox Annotation Flows (Grok 内容理解与标注流)** — 2 files: Modifies LLM-powered post/media understanding and offline/streaming annotation tasks. / 调整大模型对图文内容的理解、流式标注与特征提取任务。
- **For You Home Mixer (「为你推荐」主混合器)** — 13 files: Changes candidate filtering, caching, pagination, or feed assembly in For You. / 改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。

**Key Files / 关键文件：**
- `[MOD]` `abuse-enforcement-service/service-lib/src/dedup_cache.rs` (+104/-13)
- `[NEW]` `under-the-hood/jetfuel/routes/timeline_trace.tsx` (+61/-0)
- `[NEW]` `under-the-hood/jetfuel/routes/actions/set_home_enabled.tsx` (+20/-0)
- `[MOD]` `abuse-enforcement-service/service-lib/src/lib.rs` (+224/-6)
- `[MOD]` `phoenix/crates/common/xai-recsys/src/util.rs` (+156/-2)
- `[MOD]` `phoenix/crates/serving/xai-recsys-proto/src/purchase_value.rs` (+104/-40)
- `[MOD]` `phoenix/xrex/data/recsys/recsys_batch.py` (+91/-20)
- `[MOD]` `phoenix/xrex/data/streaming/history_url_embedding.py` (+58/-46)

## 2026-11-19 · [`b5515177`](https://github.com/xai-org/x-algorithm/commit/b55151777cd8901111c7b5985a724f671f05d2c4) (+1696 / -432 across 46 files)

**Signals / 核心变动模块：**
- **Anti-Spam & Dedup Enforcement (反垃圾与去重拦截)** — 5 files: Tightens duplicate/spam detection caches and abuse decision pipelines. / 收紧重复文案/刷屏缓存与滥用判定链路，模板化或高频重复互动更易被拦截。
- **Negative Sentiment & Content Safety (负面情绪降权与内容安全)** — 1 files: Updates automated negativity labels, demotion multipliers, or safety classifiers. / 更新负面情绪标签、引战/纯发泄降权系数及内容安全分类器。
- **Phoenix Ranking Model (Phoenix 推荐模型核心)** — 16 files: Updates core transformer ranking pipeline, serving engine, or candidate scoring. / 更新核心推荐排序模型、推理网关或候选帖打分流程。
- **Grok / Grox Annotation Flows (Grok 内容理解与标注流)** — 1 files: Modifies LLM-powered post/media understanding and offline/streaming annotation tasks. / 调整大模型对图文内容的理解、流式标注与特征提取任务。
- **For You Home Mixer (「为你推荐」主混合器)** — 12 files: Changes candidate filtering, caching, pagination, or feed assembly in For You. / 改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。

**Key Files / 关键文件：**
- `[MOD]` `abuse-enforcement-service/service-lib/src/safety_checks.rs` (+151/-49)
- `[NEW]` `phoenix/xrex/data/recsys/long_term_author_profile.py` (+120/-0)
- `[NEW]` `home-mixer/scorers/vm_ranker_engagement_labels.rs` (+78/-0)
- `[MOD]` `home-mixer/side_effects/teacher_score_side_effect.rs` (+134/-171)
- `[MOD]` `abuse-enforcement-service/service-lib/src/action_control.rs` (+220/-37)
- `[MOD]` `visibility-filtering/rules/golden_corpus/post_notifications.rs` (+130/-4)
- `[MOD]` `abuse-enforcement-service/types/src/action_control.rs` (+122/-5)
- `[MOD]` `visibility-filtering/models/viewer.rs` (+70/-1)

## 2026-11-18 · [`9081b332`](https://github.com/xai-org/x-algorithm/commit/9081b332f25634db1c3249ebd3d56fba332fd2e6) (+4485 / -240 across 56 files)

**Signals / 核心变动模块：**
- **Anti-Spam & Dedup Enforcement (反垃圾与去重拦截)** — 9 files: Tightens duplicate/spam detection caches and abuse decision pipelines. / 收紧重复文案/刷屏缓存与滥用判定链路，模板化或高频重复互动更易被拦截。
- **Negative Sentiment & Content Safety (负面情绪降权与内容安全)** — 1 files: Updates automated negativity labels, demotion multipliers, or safety classifiers. / 更新负面情绪标签、引战/纯发泄降权系数及内容安全分类器。
- **Author & Post Engagement Signals (作者与帖子互动信号)** — 1 files: Refines how real-time post/author engagement counts hydrate into the ranker. / 优化帖子与作者历史互动信号的实时注入，影响冷启动与沉浸流分发。
- **Phoenix Ranking Model (Phoenix 推荐模型核心)** — 19 files: Updates core transformer ranking pipeline, serving engine, or candidate scoring. / 更新核心推荐排序模型、推理网关或候选帖打分流程。
- **Grok / Grox Annotation Flows (Grok 内容理解与标注流)** — 7 files: Modifies LLM-powered post/media understanding and offline/streaming annotation tasks. / 调整大模型对图文内容的理解、流式标注与特征提取任务。
- **For You Home Mixer (「为你推荐」主混合器)** — 16 files: Changes candidate filtering, caching, pagination, or feed assembly in For You. / 改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。

**Key Files / 关键文件：**
- `[MOD]` `abuse-enforcement-service/service-lib/src/safety_checks.rs` (+591/-2)
- `[NEW]` `home-mixer/side_effects/teacher_score_side_effect.rs` (+345/-0)
- `[NEW]` `grox/core/data_loaders/manual_offset_kafka_loader.py` (+301/-0)
- `[MOD]` `abuse-enforcement-service/service-lib/src/gizmoduck.rs` (+564/-65)
- `[NEW]` `phoenix/xrex/data/recsys/iceberg_layout.py` (+76/-0)
- `[MOD]` `abuse-enforcement-service/service-lib/src/service.rs` (+332/-12)
- `[MOD]` `xai-value-model/scoring.rs` (+238/-1)
- `[MOD]` `phoenix/crates/common/xai-recsys/src/util.rs` (+221/-8)

## 2026-11-17 · [`a284320b`](https://github.com/xai-org/x-algorithm/commit/a284320b66a9dce35e6f5d6b052ee308eeb12326) (+2351 / -222 across 68 files)

**Signals / 核心变动模块：**
- **Anti-Spam & Dedup Enforcement (反垃圾与去重拦截)** — 1 files: Tightens duplicate/spam detection caches and abuse decision pipelines. / 收紧重复文案/刷屏缓存与滥用判定链路，模板化或高频重复互动更易被拦截。
- **Negative Sentiment & Content Safety (负面情绪降权与内容安全)** — 5 files: Updates automated negativity labels, demotion multipliers, or safety classifiers. / 更新负面情绪标签、引战/纯发泄降权系数及内容安全分类器。
- **Author & Post Engagement Signals (作者与帖子互动信号)** — 5 files: Refines how real-time post/author engagement counts hydrate into the ranker. / 优化帖子与作者历史互动信号的实时注入，影响冷启动与沉浸流分发。
- **Phoenix Ranking Model (Phoenix 推荐模型核心)** — 21 files: Updates core transformer ranking pipeline, serving engine, or candidate scoring. / 更新核心推荐排序模型、推理网关或候选帖打分流程。
- **Grok / Grox Annotation Flows (Grok 内容理解与标注流)** — 8 files: Modifies LLM-powered post/media understanding and offline/streaming annotation tasks. / 调整大模型对图文内容的理解、流式标注与特征提取任务。
- **For You Home Mixer (「为你推荐」主混合器)** — 27 files: Changes candidate filtering, caching, pagination, or feed assembly in For You. / 改动「为你推荐」时间线的候选过滤、缓存策略或流组装规则。

**Key Files / 关键文件：**
- `[MOD]` `grox/flows/ptos/task_safety_ptos_many_media.py` (+44/-7)
- `[MOD]` `grox/flows/ptos/task_safety_ptos_policy.py` (+1/-10)
- `[NEW]` `phoenix/xrex/models/page_critic_only.py` (+319/-0)
- `[NEW]` `vm-ranker/sid_client.rs` (+168/-0)
- `[NEW]` `home-mixer/ads/user_load.rs` (+141/-0)
- `[NEW]` `home-mixer/query_hydrators/ads_user_state_query_hydrator.rs` (+24/-0)
- `[MOD]` `phoenix/xrex/models/page_rl.py` (+163/-34)
- `[MOD]` `home-mixer/models/candidate.rs` (+112/-13)
