# Swapping Data Source: Mock → UHOI MPS Server

## Current State

| Mock Data | UHOI Data |
|-----------|-----------|
| `categories.ts`: id, code, name, description, count | `uhoi-category.ts`: mpsRef, uhoiCode, name, description |
| `indicators.ts`: id, ihppId, term, categoryId | `uhoi-term.ts`: id, mpsRef, uhoiCode, categoryMpsRef, term |

## Key Challenges

1. **Identifiers**: Mock uses numeric `id`, UHOI uses string `mpsRef`
2. **No count field**: UHOI categories don't have `count` — need to calculate from terms
3. **Different field names**: `ihppId` → `uhoiCode`, `categoryId` → `categoryMpsRef`
4. **Pagination**: Static paths in `getStaticPaths()` need dynamic generation at runtime

## Critical Issues to Resolve

### Issue 1: Static Prerender vs Dynamic Data
```
Current: export const prerender = true;
Problem: getStaticPaths() runs at build time, not at request time.
If MPS server is down or slow, build fails or gets stale data.

Resolution options:
  A) Remove prerender → SSR (server-side render each request)
  B) Keep static but require MPS server at build time
  C) Hybrid: prerender first N pages, SSR for others

**Chosen: B) Static with build-time fetch**
- `prerender = true` remains
- `getStaticPaths()` fetches from MPS server at build time
- Pages are pre-generated as static HTML
- Build fails if MPS server is down (acceptable for demo)
- Data is static until next build
```

### Issue 2: URL Schema
```
Current URL: /Home/IndicatorList/{categoryId}/1  (numeric id)
UHOI mpsRef: "NCAD_001" (string)

Resolution options:
  A) Map mpsRef → numeric id (maintain backwards compatibility)
  B) Change URL to /Home/IndicatorList/{mpsRef}/1 (breaking change)
  C) Keep both: /Home/IndicatorList/{mpsRef}/page/{N}

**Chosen: Use uhoiCode (UHOI code) as URL identifier**
- URL: `/Home/IndicatorList/{uhoiCode}/1` e.g., `/Home/IndicatorList/NCAD/1`
- uhoiCode is the human-readable UHOI identifier
- mpsRef stays as internal reference for data linking
- Two unique keys: mpsRef (internal) and uhoiCode (public URL)
```

### Issue 3: Pagination Without Static Paths
```
Problem: Without getStaticPaths(), how to handle /page/1, /page/2...?
Options:
  - SSR: generate paths on each request (slower)
  - Runtime: single route with query params /?page=2
  - Cache first page, SSR for others

**Chosen: Keep getStaticPaths() for pagination**
- All category pages pre-generated at build time
- Each category has `/Home/IndicatorList/{uhoiCode}/{page}` routes
- `getStaticPaths()` fetches UHOI data, calculates pagination
- Total pages = Math.ceil(termCount / itemsPerPage)
- Build-time cost: O(total terms) to compute all paths
```

### Issue 4: MPS Server Availability
```
At build time: MPS server must be running
At runtime:    Users need MPS server for every page load
Risk:          Single point of failure if server goes down

Mitigation: Add error boundaries, fallback to cached data, health checks
```

### Issue 5: Count Calculation Performance
```
Current: count is stored per category (O(1))
UHOI:    count = terms.filter(t => t.categoryMpsRef === mpsRef).length (O(n))

Solution: Pre-compute and cache counts at module load time
```

### Issue 6: Lit Component Field Mapping
```
uhoi-indicator-list expects: { id, ihppId, term }
UHOI term has:               { id, mpsRef, uhoiCode, term, categoryMpsRef, ... }

Mapping:
  - id       → id (UHOI term.id is already a string)
  - ihppId   → uhoiCode
  - term     → term (same)
```

## Implementation Plan

### Phase 1: Update UHOI Data Layer

1. Add `count` computation to `uhoi.ts` — count terms per category
2. Add `id` field — use index or map `uhoiCode` to numeric id
3. Export unified `Category` interface matching current usage

### Phase 2: Update Search.astro (Homepage)

1. Import `getAllUhoiCategories`, `countTermsInCategory` from `uhoi.ts`
2. Fetch data: `const cats = await getAllUhoiCategories()`
3. Convert to array: `Object.values(cats)` for iteration
4. Sort by count: descending using `countTermsInCategory(cat)`
5. Update template: `cat.code` → `cat.uhoiCode`
6. Update links: `/Home/IndicatorList/${cat.uhoiCode}/1`
7. Display count using `countTermsInCategory(cat)`

### Phase 3: Update IndicatorList Pages

1. Rename route: `[categoryId]` → `[uhoiCode]`
2. Update `getStaticPaths()` to fetch from `getAllUhoiCategories()`
3. Get category terms using `getTermsByCategory(cat.mpsRef)`
4. Create `uhoi-term-list.ts` (new Lit component, DO NOT modify existing)
   - Display: uhoiCode, term
5. Create `uhoi-term-detail.ts` (new Lit component, data-driven via properties)
6. Update template to use new components
7. Create partial page: `/partial/term-detail/[id].astro` for htmx

**Term List Columns:**
- UHOI Code (uhoiCode)
- Term (term)

### Phase 4: Cleanup

1. Remove or deprecate `src/data/categories.ts` and `src/data/indicators.ts`
2. Update any other pages using mock data

## Files to Modify

| File | Changes |
|------|---------|
| `src/data/uhoi.ts` | Add count calculation, id mapping |
| `src/pages/Home/Search.astro` | Use UHOI data source |
| `src/pages/Home/IndicatorList/[...].astro` | Dynamic pagination with UHOI terms |
| `src/pages/partial/indicator-detail/[...].astro` | Use UHOI data |

## New Lit Components (DO NOT modify existing)

Create new components for UHOI schema. Keep existing components for Mock/Simu pages.

### New: `uhoi-term-list.ts`
```typescript
interface UhoiTerm {
  id: string;           // "uuid-xxx"
  mpsRef: string;        // "NCAD_001"
  uhoiCode: string;      // "NCAD" (used in URL)
  conceptCategory: string;
  conceptSubcategory?: string;
  categoryMpsRef: string;
  term: string;
  description: string;
  // ... other fields
}

// Properties:
// - terms: UhoiTerm[]
// - categoryUhoiCode: string (for pagination URL)
// - currentPage: number
// - totalPages: number
```

### New: `uhoi-term-detail.ts`
- Display full UHOI term details
- Use properties instead of slots (data-driven approach)
- `termData: UhoiTerm` property

### Keep Existing (for Mock/Simu pages)
- `uhoi-indicator-list.ts` — for mock data
- `uhoi-indicator-detail.ts` — for mock data