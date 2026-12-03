import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '工作笔记',
  description: '工作记录、技术笔记与可视化报告归档',
  cleanUrls: true,
  lastUpdated: true,
  base: process.env.VITEPRESS_BASE || '/',
  markdown: {
    lineNumbers: true
  },
  themeConfig: {
    nav: [
      { text: '笔记', link: '/notes/' },
      { text: '报告', link: '/reports/' },
      { text: '私有区', link: '/private/' }
    ],
    sidebar: {
      '/notes/': [
        {
          text: '笔记',
          items: [
            { text: '全部笔记', link: '/notes/' },
            { text: 'pg_trgm 与 pgvector 相似度检索', link: '/notes/2026-12-03-pg-similarity-report' },
            { text: 'agent 产出可视化报告的流程', link: '/notes/2026-12-02-agent-workflow' }
          ]
        }
      ],
      '/reports/': [
        {
          text: '报告归档',
          items: [{ text: '总览', link: '/reports/' }]
        }
      ],
      '/private/': [
        {
          text: '私有区',
          items: [{ text: '说明', link: '/private/' }]
        }
      ]
    },
    search: {
      provider: 'local'
    },
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一页',
      next: '下一页'
    },
    lastUpdated: {
      text: '最后更新'
    },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '主题'
  }
})
