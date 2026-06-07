import z from "astro/zod";
import type { mps_ref } from "./commons";

export const UhoiCategorySchema = z.object({
  mpsRef: z.string(),
  uhoiCode: z.string(),  // there might be slashes in the code, so we base64 encode it before use it in URL 
  description: z.string().default(""),
  name: z.string(),
  parentMpsRef: z.string().optional(),
  get builtinSubcategories() { return z.array(UhoiCategorySchema).optional() },
});

/// RawUhoiCategory do not have info about all subcategories, only the immediate children. 
/// notice, subcategories do not have subcategories of their own
export type RawUhoiCategory = z.infer<typeof UhoiCategorySchema>;

export type UhoiCategory = RawUhoiCategory & { subcategories: { [key: mps_ref]: UhoiCategory } };

export const buildUhoiCategoryTree = (rawCategories: RawUhoiCategory[]): { [key: mps_ref]: UhoiCategory } => {
  const cast = (cat: RawUhoiCategory) => ({ ...cat, subcategories: {} } satisfies UhoiCategory);
  const roots = rawCategories
    .filter(c => !c.parentMpsRef)
    .map(c => {
      const subcats = c.builtinSubcategories?.map(cast) || [];
      return {
        ...c,
        subcategories: Object.fromEntries(subcats.map(sub => [sub.mpsRef, sub]))
      }
    });
  const cats = Object.fromEntries(roots.map(c => [c.mpsRef, c]));

  for (const cat of rawCategories) {
    if (!cat.parentMpsRef) continue; // already in roots
    const parent = cats[cat.parentMpsRef];
    if (parent) {
      parent.subcategories[cat.mpsRef] = cast(cat);
    }
  }
  return cats;
}


const API_URL = "http://localhost:63320/uhoi/nodes/uhoi-category";

export async function fetchUhoiCategories(): Promise<RawUhoiCategory[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch uhoi categories: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Expected array response from uhoi categories API");
  }

  return data.map((item: unknown) => UhoiCategorySchema.parse(item));
}

export async function getUhoiCategoryByMpsRef(mpsRef: string): Promise<RawUhoiCategory | null> {
  const categories = await fetchUhoiCategories();
  return categories.find(c => c.mpsRef === mpsRef) || null;
}

export async function getAllUhoiCategory(): Promise<RawUhoiCategory[]> {
  const categories = await fetchUhoiCategories();

  function flatten(category: RawUhoiCategory): RawUhoiCategory[] {
    return [category, ...category.builtinSubcategories?.flatMap(flatten) || []];
  }

  return categories.flatMap(flatten);
}