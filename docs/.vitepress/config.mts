import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '工作与学习',
  description: '工作记录、学习笔记与可视化报告归档',
  cleanUrls: true,
  lastUpdated: true,
  base: process.env.VITEPRESS_BASE || '/',
  markdown: {
    lineNumbers: true
  },
  themeConfig: {
    nav: [
      { text: '工作记录', link: '/work/' },
      { text: '学习笔记', link: '/study/' },
      { text: '私有区', link: '/private/' }
    ],
    sidebar: {
      '/work/': [
        {
          text: '工作记录',
          items: [
            { text: '总览', link: '/work/' },
            { text: 'agent 产出可视化报告的流程', link: '/work/2026-12-02-agent-workflow' },
            { text: '报告归档', link: '/work/reports' }
          ]
        }
      ],
      '/study/': [
        {
          text: '学习笔记',
          items: [
            { text: '总览', link: '/study/' },
            {
              text: 'PostgreSQL',
              collapsed: false,
              items: [
                { text: 'pg_trgm 与 pgvector 相似度检索', link: '/study/postgresql/2026-12-03-pg-similarity' }
              ]
            }
          ]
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
