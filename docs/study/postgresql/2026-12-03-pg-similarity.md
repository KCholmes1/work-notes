# pg_trgm 与 pgvector 相似度检索

> 2026-12-03 · 标签：PostgreSQL、检索、报告

## 背景

芯片规格书厂商识别需要两层能力：字面相似的归一（错别字、全称/简称）和语义相似的召回（同义引脚名、跨语言）。对应 PostgreSQL 里就是 pg_trgm 和 pgvector。

## 关键结论

- **GIN 与 GiST 的取舍**：筛选用 GIN，排序用 GiST。两者可以同时建，由查询形态自动选择。
- **三个字符串函数**：`similarity` 是整串 Jaccard；`word_similarity` 在长文本里找最像的片段（片段可切断词）；`strict_word_similarity` 要求片段整词对齐。阈值分别按 0.3 / 0.6 / 0.5 起步。
- **命名差异不是拼写差异**：`onsemi` 与 `on semiconductor` 三种函数都低于阈值，属于缩写问题，应当交给别名词典或向量召回。
- **先召回后过滤的坑**：ANN 索引看不见过滤列。`tenant_id` 只占 0.5% 时，`ef_search=40` 的期望命中约 0.2 条，几乎必然空结果；调大参数治标不治本，正解是部分索引或分区。

## 产出

完整报告（含 trigram 计算器、GIN/GiST 建索引动画、向量度量演示、过滤召回动画）已归档：

<a href="../../reports/pg-similarity/" target="_blank">打开《PostgreSQL 相似度检索全景》</a>

## 可复用的部分

- 报告里的「先召回后过滤」散点动画，改一下数据结构就能复用到其他过滤选择性场景。
- 别名词典 + trigram + 向量的三段式链路，可以直接作为厂商主数据归一的方案骨架。
