# Product Requirements Document: UHOI Web 静态演示版

**Version**: 1.0
**Date**: 2026-06-03
**Author**: Sarah (Product Owner)
**Quality Score**: 91/100

---

## Executive Summary

这是一个 UHOI（Uniform Human Biological Data Object Identifier）生物医学指标查询平台的 Astro 复刻项目。目标是使用静态数据快速构建一个可运行的演示版本（MVP），完整还原 www.uhoi.org.cn 的核心功能：首页搜索与饼图、分类浏览、指标列表与详情、画廊展示、帮助文档等。

项目采用 Astro 框架 + Tailwind CSS + ECharts 技术栈，利用动态路由实现分页功能。静态数据架构为后续接入真实后端 API 做好准备。MVP 优先交付，确保核心用户体验流畅，文档页面先使用占位符后续补充。

---

## Problem Statement

**Current Situation**: 原站 www.uhoi.org.cn 存在以下问题：
- 技术栈老旧（ASP.NET + jQuery）
- 部署维护成本高
- 无法快速迭代新功能

**Proposed Solution**: 使用现代 Astro 框架重建，静态数据先行，快速交付可运行演示

**Business Impact**:
- 降低开发和部署成本
- 提升页面加载性能和 SEO
- 为未来功能扩展（SSR、真实 API）打下基础

---

## Success Metrics

**Primary KPIs:**
- **页面加载时间**: 首页 < 2s（ Lighthouse Performance > 80）
- **功能覆盖率**: MVP 阶段实现 5 个核心页面（首页、搜索、指标列表、画廊、帮助）
- **视觉还原度**: 与原站对比，主要区块颜色、布局一致性 > 90%

**Validation**: 启动 `npm run dev` 本地预览，对比原站逐一验证功能

---

## User Personas

### Primary: 生物医学研究人员

- **Role**: 科研人员、临床医生、数据分析师
- **Goals**: 快速查找 UHOI 编码、了解指标定义、浏览分类数据
- **Pain Points**: 原站搜索体验单一、加载慢、无法离线使用
- **Technical Level**: Intermediate（熟悉生物信息学工具，对前端技术了解有限）

### Secondary: 数据工程师

- **Role**: 数据标准化工程师、生物信息学开发者
- **Goals**: 了解 UHOI 分类结构、获取元数据用于数据映射
- **Pain Points**: 需要查阅大量指标定义文档
- **Technical Level**: Advanced（可使用 API、处理结构化数据）

---

## User Stories & Acceptance Criteria

### Story 1: 首页浏览与搜索

**As a** 生物医学研究人员
**I want to** 在首页浏览分类分布饼图并搜索指标
**So that** 快速了解 UHOI 数据库规模和定位目标指标

**Acceptance Criteria:**
- [ ] 首页显示深蓝色 Hero 区域，包含搜索框和描述文案
- [ ] 饼图正确渲染 19 个分类，数据与原站一致
- [ ] 图例可点击切换显示/隐藏对应分类
- [ ] 输入关键词点击搜索按钮，跳转到 Search 页面并显示结果
- [ ] Stats 区域显示 Total Count: 58297 和 Category Count: 19

### Story 2: 分类浏览

**As a** 数据工程师
**I want to** 查看所有 UHOI 分类及数量
**So that** 了解分类结构和数据分布

**Acceptance Criteria:**
- [ ] Search 页面显示 3 列表格：Category / Description / Count
- [ ] 按 Count 降序排列（NCAD 32083 排第一）
- [ ] 每行可点击，跳转到对应分类的指标列表
- [ ] Search 页面顶部有与首页相同的搜索框

### Story 3: 指标列表分页浏览

**As a** 生物医学研究人员
**I want to** 按分类浏览指标列表并查看详情
**So that** 找到特定指标并了解其完整元数据

**Acceptance Criteria:**
- [ ] IndicatorList 页面双栏布局：左侧指标表格，右侧详情面板
- [ ] 表格显示 IHPPId 和 Term，每页 10 条
- [ ] 分页导航正确工作（1, 2, 3 ... >>）
- [ ] 点击任意行，右侧面板显示该指标的 UHOI 元数据
- [ ] Header 动态显示当前分类名称（如 "Indicator Search -NCAD"）
- [ ] 移动端双栏折叠为单列，表格水平滚动

### Story 4: 画廊浏览

**As a** 科研人员
**I want to** 了解 UHOI 数据来源
**So that** 评估数据可靠性和适用范围

**Acceptance Criteria:**
- [ ] Gallery 页面显示项目来源卡片（如 IHPP）
- [ ] 点击卡片跳转 GalleryDetail 页面
- [ ] GalleryDetail 显示 19 分类表格（按 categoryId 升序排列）

### Story 5: 帮助文档

**As a** 新用户
**I want to** 了解 UHOI 是什么以及如何使用
**So that** 快速上手平台

**Acceptance Criteria:**
- [ ] Help 页面显示导航链接和 19 分类描述
- [ ] HelpHome/Search/Gallery/FAQ 四个子页面存在
- [ ] 页面使用占位符内容，后续补充完整文档

---

## Functional Requirements

### Feature 1: 共享布局组件

- **Header**: `bg-[#1976d2]` 蓝色背景，白色 "Indicator Search " 标题
- **Nav**: `bg-[#90caf9]` 浅蓝背景，4 个导航链接（Home/Search/Gallery/Help）
- **Footer**: ICP 备案链接居中显示

### Feature 2: Hero 搜索框

- 深蓝背景 `bg-[#0d47a1]`
- 圆角输入框 + 搜索按钮
- 表单提交跳转到 `/Home/Search?SearchContent={keyword}`
- 响应式：移动端撑满宽度

### Feature 3: 首页统计卡片

- 两列布局：`basis-64`
- 左侧：data-01.svg 图标 + "Total Count:58297"
- 右侧：data-02.svg 图标 + "Category Count:19"

### Feature 4: ECharts 饼图

- 19 个扇区，数据与分类统计一致
- 图例在右侧（`x: 60%`），显示 Category Code + Description
- 图例可点击切换显示/隐藏
- 中心位于左侧（`center: ['35%', '60%']`）
- 饼图容器高度 480px

### Feature 5: Search 页面分类表格

- 3 列：Category / Description / Count
- 按 Count 降序排列
- 行 hover 高亮 `hover:bg-gray-200`
- 点击跳转 `/Home/IndicatorList?categoryId={id}&SearchContent=`

### Feature 6: IndicatorList 分页页面

- **URL 格式**: `/Home/IndicatorList/[categoryId]/[page].astro`
- 左侧表格：IHPPId + Term，每页 10 条
- 右侧详情面板：初始为空，点击行后显示
- 分页：显示当前页码和总页数，`>>` 跳转末页
- 动态 Header 显示分类名

### Feature 7: Gallery 页面

- 卡片布局（两栏），圆角阴影
- 目前仅一张 IHPP 卡片
- 点击跳转 GalleryDetail（新窗口）

### Feature 8: GalleryDetail 页面

- 表格：Category / Description / Count
- 按 categoryId 升序排列（1→19）
- 行点击跳转 IndicatorList（新窗口）

### Feature 9: Help 页面

- 导航卡片：Home Page Overview / Search Page / Gallery Page / FAQ
- 分类描述列表：19 个分类的代码、名称、说明

### Feature 10: Help 子页面

- HelpHome / HelpSearch / HelpGallery / HelpFAQ
- 白色卡片 + 蓝色标题 + 内容占位符
- 后续补充完整文档内容

### Out of Scope

- 真实后端 API 集成
- 用户认证系统
- 数据导出功能
- 多语言支持

---

## Technical Constraints

### Performance

- 首页加载 < 2s（Lighthouse Performance > 80）
- 饼图渲染 < 500ms
- 分页导航无白屏闪烁

### Security

- 无敏感数据，纯静态内容
- 无需用户认证

### Integration

- Tailwind CSS: CDN 方式（`<script src="https://cdn.tailwindcss.com"></script>`）
- ECharts: CDN 方式（`<script src="/Scripts/echarts.min.js"></script>`）
- jQuery: 不使用，使用原生 JS 替代

### Technology Stack

- **Framework**: Astro 6.4.2
- **Styling**: Tailwind CSS 3.x（CDN）
- **Charts**: Apache ECharts 5.x（CDN）
- **Language**: TypeScript
- **Build**: 静态站点生成（SSG）+ 动态路由预生成

---

## MVP Scope & Phasing

### Phase 1: MVP（当前阶段）

- [x] 项目初始化（Astro + 依赖）
- [ ] 配置 Tailwind CSS
- [ ] 创建 Layout 组件
- [ ] 创建 Header/Nav/Footer 组件
- [ ] 创建 Hero 搜索框组件
- [ ] 创建 Stats 统计卡片
- [ ] 创建 ECharts 饼图
- [ ] 首页组装（index.astro）
- [ ] Search 页面（分类表格）
- [ ] IndicatorList 动态路由（分页）
- [ ] Gallery 页面
- [ ] GalleryDetail 页面
- [ ] Help 页面（占位符）
- [ ] Help 子页面（占位符）
- [ ] 静态数据文件（categories.ts）
- [ ] 预览验证

**MVP Definition**: 用户可在本地启动项目，浏览首页、搜索分类、查看指标列表、浏览画廊和帮助文档。

### Phase 2: Enhancements（后续）

- 补充 Help 文档完整内容
- 接入真实后端 API
- 添加单元测试
- 优化 SEO 元数据
- 添加 Loading 状态

### Future Considerations

- SSR 模式部署
- 多语言支持
- 数据导出功能
- 用户收藏/历史记录

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation Strategy |
|------|------------|--------|---------------------|
| 饼图渲染性能 | Low | Low | ECharts 足够高效，静态数据量小 |
| 移动端适配问题 | Medium | Medium | 使用 Tailwind 响应式类，测试多设备 |
| 分页数据量大 | Low | Medium | 预生成所有页面，用户体验流畅 |
| Help 文档内容缺失 | High | Low | MVP 使用占位符，明确后续计划 |

---

## Dependencies & Blockers

**Dependencies:**
- Tailwind CSS CDN
- ECharts CDN
- 静态数据 JSON 文件

**Known Blockers:**
- 无

---

## Appendix

### Glossary

- **UHOI**: Uniform Human Biological Data Object Identifier，统一人类生物数据对象标识符
- **Indicator**: 生物医学指标，如血压、血糖等
- **IHPP**: International Human Phenome Project，国际人类表型组项目
- **categoryId**: 分类 ID（1-19），对应不同的生物医学领域

### References

- 原站: http://www.uhoi.org.cn
- 目标页面结构: notes-for-ai/clone-website-task-plan.md
- Astro 文档: https://docs.astro.build
- Tailwind CSS: https://tailwindcss.com
- ECharts: https://echarts.apache.org

### 文件结构

```
uhoi-web/
├── src/
│   ├── layouts/
│   │   └── Layout.astro
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Nav.astro
│   │   ├── Hero.astro
│   │   ├── Stats.astro
│   │   ├── PieChart.astro
│   │   └── Footer.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── Home/
│   │       ├── Search.astro
│   │       ├── IndicatorList.astro
│   │       ├── IndicatorList/
│   │       │   └── [categoryId]/
│   │       │       └── [page].astro
│   │       ├── Gallery.astro
│   │       ├── GalleryDetail.astro
│   │       ├── Help.astro
│   │       ├── HelpHome.astro
│   │       ├── HelpSearch.astro
│   │       ├── HelpGallery.astro
│   │       └── HelpFAQ.astro
│   └── data/
│       ├── categories.ts
│       └── indicators/
│           └── [categoryId].json
├── public/
│   ├── images/
│   │   ├── data-01.svg
│   │   └── data-02.svg
│   └── Scripts/
│       └── echarts.min.js
├── docs/
│   └── uhoi-web-prd.md
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

---

*This PRD was created through interactive requirements gathering with quality scoring to ensure comprehensive coverage of business, functional, UX, and technical dimensions.*
