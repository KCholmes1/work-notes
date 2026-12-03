import { defineConfig } from 'vitepress'
import { generateSidebar } from 'vitepress-sidebar'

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
      { text: '上传', link: '/upload' },
      { text: '私有区', link: '/private/' }
    ],
    sidebar: generateSidebar({
      documentRootPath: '/docs',
      useTitleFromFileHeading: true,
      useTitleFromFrontmatter: true,
      useFolderTitleFromIndexFile: true,
      useFolderLinkFromIndexFile: true,
      includeRootIndexFile: false,
      includeFolderIndexFile: false,
      collapsed: true,
      collapseDepth: 1,
      sortMenusByName: true,
      sortMenusOrderByDescending: true,
      hyphenToSpace: true
    }),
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
