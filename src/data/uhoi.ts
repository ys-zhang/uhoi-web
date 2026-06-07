import { type UhoiCategory, fetchUhoiCategories, buildUhoiCategoryTree } from "./uhoi/uhoi-category";
import { type UhoiTerm, fetchUhoiTerms } from "./uhoi/uhoi-term";

let _categories: UhoiCategory[] | null = null;
let _terms: UhoiTerm[] | null = null;

/// lazy load and cached uhoi categories 
export const getAllUhoiCategories = async () => {
  if (!_categories) {
    const _rawCategories = await fetchUhoiCategories()
    _categories = buildUhoiCategoryTree(_rawCategories);
  };
  return _categories;
};

/// lazy load and cached uhoi terms 
export const getAllUhoiTerms: () => Promise<UhoiTerm[]> = async () => {
  if (!_terms) _terms = await fetchUhoiTerms();
  return _terms;
};

export async function getTermsByCategory(categoryMpsRef: string): Promise<UhoiTerm[]> {
  const terms = await getAllUhoiTerms();
  return terms.filter(t =>
    t.categoryMpsRef === categoryMpsRef || t.subcategoryMpsRef === categoryMpsRef
  );
}