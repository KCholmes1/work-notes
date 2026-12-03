---
layout: home

hero:
  name: 工作笔记
  text: 记录 · 归档 · 可检索
  tagline: 日常笔记用 Markdown 写，可视化报告以 HTML 原样归档，push 即发布
  actions:
    - theme: brand
      text: 浏览笔记
      link: /notes/
    - theme: alt
      text: 报告归档
      link: /reports/

features:
  - title: Markdown 笔记
    details: 标题、列表、代码块直接写，自动生成侧边栏和全文搜索，改起来比手写 HTML 快得多。
  - title: HTML 报告零改动归档
    details: agent 生成的可视化报告丢进 public/reports/ 就能访问，样式和脚本完全保留。
  - title: 一次 push 自动上线
    details: 推到 GitHub 后由 Actions 构建并发布到 GitHub Pages；要私有内容时切到 Cloudflare Pages + Access。
---

## 这个站点怎么用

- 写新笔记：在 `docs/notes/` 新建 `YYYY-MM-DD-主题.md`，再在 [笔记索引](/notes/) 和 `config.mts` 侧边栏各加一行。
- 归档新报告：把 HTML 放进 `docs/public/reports/<名称>/index.html`，在 [报告归档](/reports/) 表格里加一行。
- 本地预览：`npm run dev`；构建产物：`npm run build`。