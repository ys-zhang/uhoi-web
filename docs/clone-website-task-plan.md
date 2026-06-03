# UHOI Web - Astro 复刻计划

## 目标网站

All pages: http://www.uhoi.org.cn

## 页面结构分析

### 共享组件（所有页面）

| 区块 | 内容 |
|------|------|
| Header | 蓝色栏 `bg-[#1976d2]` + "Indicator Search " 标题（白字） |
| Nav | 4个导航链接：Home / Search / Gallery / Help，背景色 `bg-[#90caf9]`（白字） |
| Footer | ICP备案链接：`沪ICP备2024059073号-2` → https://beian.miit.gov.cn |

**技术栈**: Tailwind CSS (CDN), ECharts (CDN), jQuery 3.4.1 (CDN)

---

### 页面清单

| 路由 | 页面名称 | 核心功能 |
|------|---------|---------|
| `/` | Homepage（首页） | Hero搜索框 + Stats统计卡 + ECharts饼图 |
| `/Home/Search` | Search（搜索） | Hero搜索框 + Category分类表格 |
| `/Home/IndicatorList?categoryId=X` | Indicator List（指标列表） | 左栏分页表格 + 右栏AJAX详情 |
| `/Home/Gallery` | Gallery（画廊） | 卡片布局展示来源项目 |
| `/Home/GalleryDetail` | Gallery Detail | 19分类表格（按categoryId排序） |
| `/Home/Help` | Help（帮助） | 帮助导航 + 19分类描述 |
| `/Home/HelpHome` | Help - Home Page Overview | 文档：首页使用说明 |
| `/Home/HelpSearch` | Help - Search Page | 文档：搜索页 + 详情页说明 |
| `/Home/HelpGallery` | Help - Gallery Page | 文档：画廊页说明 |
| `/Home/HelpFAQ` | Help - FAQ | FAQ（4个问答） |
| `/Home/IndicatorDetail` | Indicator Detail (AJAX) | UHOI完整元数据显示 |

---

### 页面详情

#### 1. Homepage (`/`)

| 区块 | 内容 |
|------|------|
| Hero/Search | 深蓝背景 `bg-[#0d47a1]` 搜索框 + 描述文案 |
| Stats | 2个统计数字：Total Count:58297 / Category Count:19，带SVG图标 |
| Chart | ECharts饼图（19个类别分布，数据如下）|

**描述文案**（两个 `<h1>` 块）:
```
UHOI Server provides unified search and navigation across Indicator Name—Meaning group code—UHOI,
aggregating key metadata including unique concepts, dimensional units, provenance, and logic domain
to support feature matching, standardization, and method reuse, with continuous expansion for research
and applications.

Learn more about how it works in our Help guide, including category overviews and definitions.
```

#### 2. Search (`/Home/Search`)

| 区块 | 内容 |
|------|------|
| Hero/Search | 同首页搜索框 |
| Category表格 | 3列：Category / Description / Count；按Count降序排列；行可点击 → IndicatorList |

#### 3. IndicatorList (`/Home/IndicatorList?categoryId=X&SearchContent=&PIndex=Y`)

**两栏布局**（50% + 50%）：

| 左栏 | 右栏 |
|------|------|
| 表格：IHPPId + Term（10条/页） | 空占位，AJAX加载 IndicatorDetail |
| 底部：分页导航（`>>` 跳转末页） | |

**Header动态**: `Indicator Search -[CategoryName]`，如 `Indicator Search -NCAD`

#### 4. IndicatorDetail（AJAX, `/Home/IndicatorDetail`）

返回HTML片段，包含字段：
- UHOI（完整编码）
- Concept Category
- Concept Subcategory
- Term
- Description
- Measurement Code
- Type
- Unit
- Logic ID
- VariableID

#### 5. Gallery (`/Home/Gallery`)

卡片布局（两栏），目前只有一张卡片：
- 标题: International Human Phenome Project (Phase l)
- 描述: IHPP项目介绍
- 点击 → GalleryDetail（新窗口）

#### 6. GalleryDetail (`/Home/GalleryDetail`)

表格：Category / Description / Count（19行），**按categoryId升序排列**（1→19）
每行可点击 → IndicatorList（新窗口）

#### 7. Help (`/Home/Help`)

| 区块 | 内容 |
|------|------|
| 导航卡片 | 4个链接：Home Page Overview / Search Page / Gallery Page / FAQ |
| 分类描述列表 | 19个分类的完整描述（代码 + 名称 + 说明）|

#### 8-11. Help子页面（文档内容页）

格式一致：白色圆角卡片 + `<h2>` 蓝色标题 + `<hr>` 分隔，内容为说明性文字。
- HelpHome: 1.1 搜索UHOI代码 / 1.2 交互式饼图说明
- HelpSearch: 2.1 搜索栏 / 2.2 分类列表 / 2.3 详情页（左右双栏）
- HelpGallery: Gallery页面说明
- HelpFAQ: 4个问答（What is UHOI? / How to contribute? / How to use? / How to cite?）

---

### 饼图数据（19个分类）

| 名称 | 描述 | 数量 |
|------|------|------|
| NCAD | Nuleic Acid | 32083 |
| PRTM | Proteome | 16217 |
| MTBM | Metabolome | 2030 |
| ICPC | Immunological Cell Phenotyping Characteristics | 1346 |
| IMMC | Integrated Multidimensional Microbiome Characteristics | 1255 |
| MRTM | Multidimensional Radiomic Texture and Morphology | 856 |
| OMMT | Ocular Multimodal Metrics | 841 |
| CSPC | Comprehensive Systemic Physiological Characteristics | 677 |
| APFG | Auditory Physiological Function | 584 |
| BCSM | Body Composition and Skeletal Metrics | 555 |
| HEQN | Health Questionnaire | 444 |
| PPSF | Physiological Performance and Structural Features | 297 |
| SAEC | Sleep Architecture and Event Characteristics | 277 |
| VAPF | Vocal Acoustics and Perturbation Features | 181 |
| CFLD | Craniofacial Linear Distances | 171 |
| BCPT | Behavioral and Cognitive-Psychological Traits | 148 |
| MASP | Macrostructural Anatomy and Signal Properties | 142 |
| CECC | Cardiac Electrophysiological Characteristics | 98 |
| BCHC | Biochemistry and Hematology Characteristics | 95 |

### 分类完整描述（用于Help页面）

| 名称 | 描述 |
|------|------|
| NCAD | Nuleic Acid — Features of genes and transcripts annotated with ENSG and HGNC identifiers. |
| PRTM | Proteome — Protein-level metrics referenced against UniProt knowledgebase entries. |
| MTBM | Metabolome — Metabolite measures linked to HMDB, PubChem, and Lipid Maps databases. |
| ICPC | Immunological Cell Phenotyping Characteristics — Proportions and phenotyping of immune cell subsets within the total population of circulating cells. |
| IMMC | Integrated Multidimensional Microbiome Characteristics — Multidimensional features of gut microbiome composition, diversity, and relative abundance of taxa. |
| MRTM | Multidimensional Radiomic Texture and Morphology — Quantitative imaging features describing tumor texture, shape, and morphological patterns from radiological scans. |
| OMMT | Ocular Multimodal Metrics — Comprehensive measurements of eye health, including retinal structure, intraocular pressure, and visual function. |
| CSPC | Comprehensive Systemic Physiological Characteristics — Broad set of systemic physiological measures reflecting overall bodily function and vital signs. |
| APFG | Auditory Physiological Function — Metrics of auditory system function, including hearing sensitivity and response to auditory stimuli. |
| BCSM | Body Composition and Skeletal Metrics — Body composition metrics like fat and muscle mass, alongside skeletal size and bone density measurements. |
| HEQN | Health Questionnaire — Self-reported personal hygiene habits, lifestyle behaviors, and subjective health perceptions. |
| PPSF | Physiological Performance and Structural Features — Physical capability metrics, performance tests, and structural integrity of musculoskeletal components. |
| SAEC | Sleep Architecture and Event Characteristics — Characteristics of sleep architecture, including sleep stage patterns and specific events like apneas. |
| VAPF | Vocal Acoustics and Perturbation Features — Acoustic properties of voice, including pitch, jitter, shimmer, and other perturbation analysis metrics. |
| CFLD | Craniofacial Linear Distances — Linear distance measurements between key craniofacial landmarks, defining facial morphology and structure. |
| BCPT | Behavioral and Cognitive-Psychological Traits — Behavioral tendencies, cognitive performance scores, and psychological assessment profile characteristics. |
| MASP | Macrostructural Anatomy and Signal Properties — Macroscale anatomical structures, volumetric measures, and fundamental signal intensity properties from medical imaging. |
| CECC | Cardiac Electrophysiological Characteristics — Electrical activity of the heart, including rhythm, conduction, and intervals from electrocardiogram (ECG) data. |
| BCHC | Biochemistry and Hematology Characteristics — Standard clinical laboratory test results from blood and urine, covering biochemistry and hematology panels. |

---

## 实现步骤

### 阶段一：项目初始化
1. Astro 项目初始化（minimal 模板）✅
2. 安装依赖：`echarts` + `tailwindcss` ✅
3. 配置 Tailwind CSS
4. 删除默认示例代码

### 阶段二：布局组件
5. 创建 `src/layouts/Layout.astro` — 基础 HTML 骨架（lang="zh"、viewport meta、SEO title）
6. 提取 `<head>` 公共资源到 Layout

### 阶段三：Header & Nav
7. 创建 `src/components/Header.astro` — 蓝色 Header + 导航栏
8. 用 Tailwind classes 复刻 `#1976d2` + `#90caf9` 配色
9. 实现响应式导航（移动端折叠）

### 阶段四：Hero / Search 区块
10. 创建 `src/components/Hero.astro` — 深蓝背景（`#0d47a1`）搜索框组件
11. 搜索表单保持 `/Home/Search` 路由结构
12. 响应式布局（移动端撑满宽度）

### 阶段五：Stats + ECharts 饼图
13. 创建 `src/components/Stats.astro` — 两列统计卡片（58297 总数 / 19 分类）
14. 创建 `src/components/PieChart.astro` — 使用 ECharts 渲染饼图
15. 使用 `client:load` 指令确保客户端渲染

### 阶段六：Footer
16. 创建 `src/components/Footer.astro` — ICP备案链接

### 阶段七：首页组装
17. 编辑 `src/pages/index.astro`，组合所有组件
18. 调整全局 Tailwind 配置（颜色扩展）

### 阶段八：Search 页面
19. 创建 `src/pages/Home/Search.astro`
20. 搜索框 + 分类表格（按Count降序）
21. 表格行点击跳转 IndicatorList

### 阶段九：IndicatorList 页面
22. 创建 `src/pages/Home/IndicatorList.astro`
23. 左侧：分页表格（IHPPId + Term）
24. 右侧：IndicatorDetail 面板（AJAX加载）
25. 动态Header显示当前分类名

### 阶段十：Gallery 页面
26. 创建 `src/pages/Home/Gallery.astro` — 卡片布局
27. 创建 `src/pages/Home/GalleryDetail.astro` — 分类表格（按categoryId升序）

### 阶段十一：Help 页面
28. 创建 `src/pages/Home/Help.astro` — 帮助导航 + 19分类描述
29. 创建 `src/pages/Home/HelpHome.astro`
30. 创建 `src/pages/Home/HelpSearch.astro`
31. 创建 `src/pages/Home/HelpGallery.astro`
32. 创建 `src/pages/Home/HelpFAQ.astro`

### 阶段十二：SSR / 路由（可选）
33. 配置 Astro SSR 适配器（Node.js）并实现后端路由
34. 或者先用静态页面 + 后续接入真实 API

### 阶段十三：预览验证
35. 启动 dev server，对比原站视觉一致性
36. 检查响应式布局（手机/iPad/桌面）
37. 确认 ECharts 饼图正确渲染
38. 测试表格交互和AJAX详情加载

---

## 目标文件结构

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
│   │       ├── Gallery.astro
│   │       ├── GalleryDetail.astro
│   │       ├── Help.astro
│   │       ├── HelpHome.astro
│   │       ├── HelpSearch.astro
│   │       ├── HelpGallery.astro
│   │       └── HelpFAQ.astro
│   ├── data/
│   │   └── categories.ts       # 19个分类的静态数据
│   └── styles/
│       └── global.css
├── public/
│   └── images/
│       ├── data-01.svg
│       └── data-02.svg
├── astro.config.mjs
├── tailwind.config.mjs
└── package.json
```

---

## 数据结构参考

```typescript
// categories.ts
export const categories = [
  { id: 1, code: 'CSPC', name: 'Comprehensive Systemic Physiological Characteristics', count: 677 },
  { id: 2, code: 'CFLD', name: 'Craniofacial Linear Distances', count: 171 },
  // ...
  { id: 18, code: 'NCAD', name: 'Nuleic Acid', count: 32083 },
  { id: 19, code: 'VAPF', name: 'Vocal Acoustics and Perturbation Features', count: 181 },
];

// 分类完整描述（用于Help页面）
export const categoryDescriptions: Record<string, string> = {
  NCAD: 'Features of genes and transcripts annotated with ENSG and HGNC identifiers.',
  // ...
};
```
