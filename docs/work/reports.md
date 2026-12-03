# 报告归档

每份报告都是一个自包含的 HTML 页面，放在 `docs/public/reports/<名称>/index.html`，无需改动即可访问。

| 报告 | 主题 | 日期 | 入口 |
| --- | --- | --- | --- |
| PostgreSQL 相似度检索全景 | pg_trgm / pgvector / 方案选型 | 2026-12-03 | <a href="../reports/pg-similarity/" target="_blank">打开</a> |

## 新增一份报告

1. 新建目录 `docs/public/reports/<名称>/`，把入口 HTML 放进去并命名为 `index.html`。
2. 如果是多文件报告（HTML + assets 目录），整个目录一起放，保持相对路径不变。
3. 在上表加一行，入口写相对链接 `../reports/<名称>/`。
