---
layout: home

hero:
  name: 工作与学习
  text: 记录 · 归档 · 可检索
  tagline: 工作记录与学习笔记用 Markdown 写，可视化报告以 HTML 原样归档
  actions:
    - theme: brand
      text: 工作记录
      link: /work/
    - theme: alt
      text: 学习笔记
      link: /study/

features:
  - title: 工作记录
    details: 过程记录、流程沉淀、问题与解法，按时间或主题建子文件夹归档。
  - title: 学习笔记
    details: 按技术主题分目录整理，左侧菜单随文件夹层级展开收缩。
  - title: 报告零改动归档
    details: agent 生成的可视化报告丢进 public/reports/ 就能访问，样式和脚本完全保留。
---

## 怎么用

- 写新笔记：在 `docs/work/` 或 `docs/study/<主题>/` 里新建 `YYYY-MM-DD-主题.md`，再在 [工作记录](/work/) 或 [学习笔记](/study/) 的索引里加一行，并在 `config.mts` 侧边栏补一条。
- 归档报告：把 HTML 放进 `docs/public/reports/<名称>/index.html`，在 [报告归档](/work/reports) 表格里加一行。
- 本地预览：`npm run dev`；构建产物：`npm run build`。
