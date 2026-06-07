import { type UhoiTerm, fetchUhoiTerms } from "./uhoi/uhoi-term";
import type { UhoiCategory } from "./uhoi/uhoi-category";
import { fetchUhoiCategories, buildUhoiCategoryTree } from "./uhoi/uhoi-category";
import type { mps_ref } from "./uhoi/commons";

/// Unified Category interface for display
export type UhoiCategoryWithTerms
  = UhoiCategory
  & {
    terms: UhoiTerm[],
    subcategories: { [key: mps_ref]: UhoiCategoryWithTerms }
  };

let _categories: { [key: mps_ref]: UhoiCategoryWithTerms } | null = null;
let _terms: UhoiTerm[] | null = null;

/// lazy load and cached uhoi categories
export const getAllUhoiCategories = async () => {
  if (!_categories) {
    const _rawCategories = await fetchUhoiCategories();
    const _cats = buildUhoiCategoryTree(_rawCategories);
    _categories = Object.freeze(buildUhoiCategoryWithTerm(_cats, await getAllUhoiTerms()));
  }
  return _categories;
};

/// lazy load and cached uhoi terms
export const getAllUhoiTerms = async (): Promise<UhoiTerm[]> => {
  if (!_terms) _terms = await fetchUhoiTerms();
  return _terms;
};

export async function getTermsByCategory(
  categoryMpsRef: string,
  includeSubcategories = false
): Promise<UhoiTerm[]> {
  const cats = await getAllUhoiCategories();
  const category = cats[categoryMpsRef];
  if (!category) {
    console.warn("unknown category mps_ref", categoryMpsRef);
    return [];
  }

  let terms = [...category.terms]
  if (!includeSubcategories) { return terms }
  for (const sub of Object.values(category.subcategories)) {
    terms = terms.concat(sub.terms);
  }
  return terms
}

/// Get categories with term counts pre-computed
/// the input cats will be modified by adding terms field
function buildUhoiCategoryWithTerm(
  cats: { [key: mps_ref]: UhoiCategory },
  terms: UhoiTerm[]
) {
  const addEmptyTermList = (cat: UhoiCategory) => {
    Object.assign(cat, { terms: [] });
  };

  // initialize empty term list for all categories and subcategories
  for (const cat of Object.values(cats)) {
    addEmptyTermList(cat);
    for (const sub of Object.values(cat.subcategories)) {
      addEmptyTermList(sub);
    }
  }

  const rst = cats as { [key: mps_ref]: UhoiCategoryWithTerms };

  // push terms into corresponding category/subcategory
  for (const term of terms) {
    const category = rst[term.categoryMpsRef]
    // skip terms with missing category
    if (!category) {
      console.warn("unknown category for term", term);
      continue
    };
    if (!term.subcategoryMpsRef) {
      category.terms.push(term);
    } else {
      const subcategory = category.subcategories[term.subcategoryMpsRef];
      if (!subcategory) {
        console.warn("unknown subcategory for term", term);
        continue
      }
      subcategory.terms.push(term);
    }
  }

  Object.freeze(rst);
  for (const cat of Object.values(rst)) {
    Object.freeze(cat.terms);
    Object.freeze(cat.subcategories);
    for (const sub of Object.values(cat.subcategories)) {
      Object.freeze(sub.terms);
    }
  }

  return rst;
}


export function countTermsInCategory(category: UhoiCategoryWithTerms): number {
  let count = category.terms.length;
  for (const sub of Object.values(category.subcategories)) {
    count += countTermsInCategory(sub);
  }
  return count;
}