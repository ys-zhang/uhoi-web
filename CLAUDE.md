# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a static demonstration of the UHOI (Uniform Human Biological Data Object Identifier) indicator search platform at www.uhoi.org.cn. It's an Astro project that replicates the core functionality of browsing and searching biomedical indicators across 19 categories (58,297 total indicators).

## Commands

```bash
npm install # Install dependencies
npm run dev      # Start dev server at localhost:4321
npm run build    # Build production site to ./dist/
npm run preview  # Preview production build locally
```

## Architecture

### Tech Stack

- **Framework**: Astro 6.4.2 with SSR enabled (Node adapter)
- **Styling**: Tailwind CSS via CDN
- **Charts**: Apache ECharts via CDN
- **Interactive Components**: Lit web components + htmx for partial content loading
- **Language**: TypeScript

### Page Routes

- `/` - Homepage with search and category pie chart
- `/Home/Search` - Category listing sorted by count
- `/Home/IndicatorList/[categoryId]/[page]` - Paginated indicator list (10 per page)
- `/Home/Gallery` - Data source cards
- `/Home/GalleryDetail` - Gallery detail with category table
- `/Home/Help*` - Help documentation pages
- `/partial/indicator-detail/[indicatorId]` - Partial page for htmx loading

### Data Layer

- `src/data/categories.ts` - 19 categories with counts (NCAD: 32083, PRTM: 16217, etc.)
- `src/data/indicators.ts` - Indicator data and loading utilities
- `src/config/routes.ts` - Route configuration

### Key Components

- `src/components/uhoi-indicator-list.ts` - Lit component for paginated indicator table
- `src/components/uhoi-indicator-detail.ts` - Lit component for indicator detail display
- `src/layouts/Layout.astro` - Shared layout with header, nav, and footer

### Design System

- Primary blue: `#1976d2`
- Light blue (nav): `#90caf9`
- Deep blue (hero): `#0d47a1`
- Footer: ICP备案 link centered

# Extra Knowledge

## Lit Component

- in plain html files (including the template part of astro files), do not use
  `.attr="value"`, the dot form is only available in lit template, not astro template.
- when a lit property is defined as
  `@property({ type: Number }) currentPage = 1;`
  passing in kebab form (`<my-elem current-page="2"/>`) will not work, instead you must
  add the `attribute: 'current-page'` to the property definition, i.e.
  `@property({ type: Number, attribute: 'current-page' }) currentPage = 1;`

## htmx Global Selector

- htmx 4.0 (beta-4) uses `global ` (space) prefix to target elements outside shadow DOM
- The official [doc](https://four.htmx.org/docs/features/web-components) incorrectly show `global:` (colon) but the source code checks `selector.startsWith('global ')`
- Usage in shadow DOM: `hx-target="global #indicator-detail"`
