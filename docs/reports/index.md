# 报告归档

每份报告都是一个自包含的 HTML 页面，放在 `docs/public/reports/<名称>/index.html`，无需改动即可访问。

| 报告 | 主题 | 日期 | 入口 |
| --- | --- | --- | --- |
| PostgreSQL 相似度检索全景 | pg_trgm / pgvector / 方案选型 | 2026-12-03 | <a href="./pg-similarity/" target="_blank">打开</a> |

## 新增一份报告

1. 新建目录 `docs/public/reports/<名称>/`，把 HTML 放进去并命名为 `index.html`。
2. 在上表加一行，入口用相对链接 `./<名称>/`。
3. 如果报告是单文件版（脚本、字体都已内联），直接复制即可，不需要处理依赖。
