import { categories, getCategoryById, type Category } from './categories';

export type { Category };

export interface Indicator {
  id: number;
  ihppId: string;
  term: string;
  categoryId: number;
}

// Private helper to generate indicators for a category
function generateIndicatorsForCategory(categoryId: number): Indicator[] {
  const MAX_INDICATORS_PER_CATEGORY = 20;
  return Array.from({ length: MAX_INDICATORS_PER_CATEGORY }, (_, i) => ({
    id: categoryId * 10000 + i + 1,
    ihppId: `IHPP010103.${(categoryId * 10000 + i + 1).toString()}.1`,
    term: `Indicator_${getCategoryById(categoryId)?.code || 'UNKNOWN'}_${(i + 1).toString().padStart(5, '0')}`,
    categoryId,
  }));
}

// Pre-generate all indicators - generated once at module load time
export const indicators: Indicator[] = categories.flatMap(cat =>
  generateIndicatorsForCategory(cat.id)
);

// Query helpers
export function getIndicatorsByCategoryId(categoryId: number): Indicator[] {
  return indicators.filter(ind => ind.categoryId === categoryId);
}

export function getIndicatorById(id: number): Indicator | undefined {
  return indicators.find(ind => ind.id === id);
}