---
name: programmer-blog
overview: 从零搭建一个程序员风格的个人博客网站，包含首页、博客列表、文章详情、关于我等核心页面，具备代码高亮、终端风格 UI 等程序员特色设计。
design:
  architecture:
    framework: html
    component: shadcn
  styleKeywords:
    - 暗色极客终端
    - 矩阵绿色 Accent
    - 等宽字体排版
    - 代码编辑器风格
    - 毛玻璃卡片
    - 打字机动效
    - 命令行提示符装饰
  fontSystem:
    fontFamily: JetBrains Mono
    heading:
      size: 36px
      weight: 700
    subheading:
      size: 24px
      weight: 600
    body:
      size: 16px
      weight: 400
  colorSystem:
    primary:
      - "#00FF41"
      - "#00D4AA"
      - "#0A84FF"
    background:
      - "#0D0D0D"
      - "#111827"
      - "#1A1F2E"
      - "#1E2433"
    text:
      - "#E2E8F0"
      - "#94A3B8"
      - "#64748B"
    functional:
      - "#FF5F57"
      - "#FFBD2E"
      - "#28CA41"
      - "#FF6B6B"
todos:
  - id: create-base
    content: 创建全局 CSS 样式系统（style.css、components.css、animations.css）及 posts.js 示例数据
    status: completed
  - id: create-index
    content: 构建首页 index.html：终端打字动效 Hero、矩阵背景 Canvas、近期文章预览区块
    status: completed
    dependencies:
      - create-base
  - id: create-blog
    content: 构建博客列表页 blog.html 及 blog.js：文章卡片网格、标签过滤、搜索功能
    status: completed
    dependencies:
      - create-base
  - id: create-post
    content: 构建文章详情页 post.html 及 post.js：marked.js 渲染、highlight.js 代码高亮、目录导航
    status: completed
    dependencies:
      - create-base
  - id: create-about
    content: 构建关于我页面 about.html 及 about.js：技能进度条动画、时间线组件、社交链接
    status: completed
    dependencies:
      - create-base
  - id: polish-nav
    content: 完善全局导航栏、Footer、响应式移动端适配及页面间路由跳转逻辑
    status: completed
    dependencies:
      - create-index
      - create-blog
      - create-post
      - create-about
---

## 用户需求

构建一个程序员/极客风格的个人博客静态网站，从零开始搭建，无需后端服务。

## 产品概述

面向程序员群体的个人博客网站，采用暗色终端风格设计，具备代码高亮、Markdown 渲染、终端动效等特色功能，展示技术文章与个人信息。

## 核心功能

- **首页**：终端模拟打字动效 Hero 区域，个人简介，近期文章预览
- **博客列表页**：文章卡片展示，支持标签/分类过滤，搜索功能
- **文章详情页**：Markdown 渲染、代码块高亮（highlight.js）、侧边目录导航
- **关于我页面**：技能栈进度条展示、时间线经历、社交链接
- **全局组件**：顶部导航栏、Footer、响应式布局适配移动端
- **视觉特效**：终端光标闪烁、命令行提示符风格、矩阵网格背景动效

## 技术栈

- **架构**：纯前端静态网站，多页面 HTML + CSS + Vanilla JavaScript
- **代码高亮**：highlight.js（CDN 引入）
- **Markdown 渲染**：marked.js（CDN 引入）
- **字体**：Google Fonts - JetBrains Mono / Fira Code（等宽字体）
- **图标**：Lucide Icons 或 内联 SVG
- **动画**：CSS Keyframes + Vanilla JS（打字机效果、光标闪烁）

## 实现方案

采用多页面静态 HTML 架构，各页面共享统一的 CSS 变量设计系统与 JS 工具函数。文章数据以 JS 对象数组形式内联存储（`data/posts.js`），通过 JavaScript 动态渲染列表与详情内容，无需构建工具。

**关键技术决策**：

- 使用 CSS 自定义属性（变量）统一管理设计 Token，保证主题一致性
- Canvas API 实现矩阵雨/网格背景特效，性能可控（requestAnimationFrame + 节流）
- marked.js 在客户端渲染 Markdown，highlight.js 后处理代码块
- URL hash 路由或直接多页面跳转（选多页面，简单可靠）

## 架构设计

```mermaid
graph TD
    A[index.html 首页] --> E[共享 CSS: style.css]
    B[blog.html 博客列表] --> E
    C[post.html 文章详情] --> E
    D[about.html 关于我] --> E
    E --> F[CSS Variables 设计系统]
    A --> G[共享 JS: main.js]
    B --> G
    C --> G
    D --> G
    G --> H[data/posts.js 文章数据]
    C --> I[highlight.js CDN]
    C --> J[marked.js CDN]
    A --> K[terminal.js 打字动效]
    A --> L[matrix.js 背景特效]
```

## 目录结构

```
project-root/
├── index.html          # [NEW] 首页：Hero 终端动效、个人简介、近期文章预览
├── blog.html           # [NEW] 博客列表页：文章卡片网格、标签过滤、搜索框
├── post.html           # [NEW] 文章详情页：Markdown 渲染、代码高亮、目录导航
├── about.html          # [NEW] 关于我页面：技能栈、时间线、社交链接
├── css/
│   ├── style.css       # [NEW] 全局样式：CSS 变量、Reset、排版、响应式
│   ├── components.css  # [NEW] 组件样式：导航栏、卡片、代码块、终端框、按钮
│   └── animations.css  # [NEW] 动画样式：打字机、光标闪烁、淡入、矩阵特效
├── js/
│   ├── main.js         # [NEW] 全局逻辑：导航切换、主题、工具函数
│   ├── terminal.js     # [NEW] 终端打字动效：TypeWriter 类、光标控制
│   ├── blog.js         # [NEW] 博客列表逻辑：渲染卡片、标签过滤、搜索
│   ├── post.js         # [NEW] 文章详情逻辑：Markdown 渲染、目录生成、代码高亮
│   ├── about.js        # [NEW] 关于页逻辑：技能进度条动画、时间线渲染
│   └── matrix.js       # [NEW] 矩阵背景特效：Canvas 动画、性能优化
├── data/
│   └── posts.js        # [NEW] 文章数据：JS 数组，含标题/标签/日期/Markdown 内容
└── assets/
    └── avatar.svg      # [NEW] 程序员风格头像占位 SVG
```

## 实现注意事项

- **性能**：Canvas 矩阵动效在首页启用，其余页面不加载；使用 `visibility: hidden` + IntersectionObserver 触发技能进度条动画，避免首屏抖动
- **highlight.js**：在 marked.js 渲染完 DOM 后调用 `hljs.highlightAll()`，避免时序问题
- **响应式**：移动端隐藏侧边目录，导航栏折叠为汉堡菜单
- **文章路由**：通过 URL `?id=xxx` 参数在 `post.html` 中读取对应文章数据
- **字体回退**：`font-family: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace` 保证等宽字体兼容性

## 设计风格

程序员极客暗色主题，以深邃的墨绿/炭黑色为背景基底，亮绿/青色作为 Accent 强调色，等宽字体贯穿全局，终端 UI 元素（命令行提示符 `、光标闪烁 `_`、括号装饰）营造代码编辑器/黑客终端氛围。

## 页面规划

### 1. 首页 (index.html)

- **顶部导航栏**：Logo（`> blog_`）+ 导航链接，毛玻璃背景，固定定位
- **Hero 终端区域**：仿终端窗口（含红黄绿三点装饰），打字机动效输出个人介绍文字，光标持续闪烁，Canvas 矩阵雨背景
- **个人简介卡片**：头像（像素风/ASCII 艺术）+ 简介文字 + 技术标签
- **近期文章预览**：3 张文章卡片横排，卡片左侧带彩色标签条
- **Footer**：社交链接图标行 + 版权信息

### 2. 博客列表页 (blog.html)

- **顶部导航栏**：同首页全局组件
- **页面标题区**：终端风格标题 `$ ls ./posts`，副标题文章数量统计
- **过滤工具栏**：标签筛选按钮组 + 搜索输入框（等宽字体，绿色边框聚焦效果）
- **文章卡片网格**：2 列响应式网格，卡片含标题、摘要、日期、标签徽章、阅读时间
- **Footer**：同首页

### 3. 文章详情页 (post.html)

- **顶部导航栏**：同全局
- **文章头部**：大标题 + 元信息行（日期/标签/阅读时间），分隔线
- **双栏布局**：左侧主内容（Markdown 渲染区，代码块暗色主题高亮）+ 右侧固定目录导航
- **代码块**：顶部语言标签 + 一键复制按钮，行号显示
- **文章底部**：标签云 + 上下篇导航

### 4. 关于我页面 (about.html)

- **顶部导航栏**：同全局
- **个人信息区**：大头像 + 名字/职位 + 一句话简介，终端风格装饰
- **技能栈区域**：分组展示（前端/后端/工具），每项技能带动画进度条，绿色填充
- **时间线区域**：竖向时间线，节点为工作/项目经历，左右交替排列
- **联系方式区**：社交链接卡片（GitHub/Twitter/Email）

## 使用的 Agent 扩展

### SubAgent

- **code-explorer**
- 用途：在构建过程中探索并验证各 HTML 页面间的资源引用路径、JS 模块依赖关系是否一致
- 预期结果：确保所有页面的 CSS/JS 引用路径正确，数据流（posts.js → blog.js/post.js）无断裂