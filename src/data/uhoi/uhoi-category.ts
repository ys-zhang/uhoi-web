import z from "astro/zod";

export const UhoiCategorySchema = z.object({
  mpsRef: z.string(),
  uhoiCode: z.string(),
  description: z.string().default(""),
  name: z.string(),
  parentMpsRef: z.string().optional(),
  get builtinSubcategories() { return z.array(UhoiCategorySchema).optional() },
});

export type UhoiCategory = z.infer<typeof UhoiCategorySchema>;

const API_URL = "http://localhost:63320/uhoi/nodes/uhoi-category";

export async function fetchUhoiCategories(): Promise<UhoiCategory[]> {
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

export async function getUhoiCategoryByMpsRef(mpsRef: string): Promise<UhoiCategory | null> {
  const categories = await fetchUhoiCategories();
  return categories.find(c => c.mpsRef === mpsRef) || null;
}

export async function getAllUhoiCategory(): Promise<UhoiCategory[]> {
  const categories = await fetchUhoiCategories();

  function flatten(category: UhoiCategory): UhoiCategory[] {
    return [category, ...category.builtinSubcategories?.flatMap(flatten) || []];
  }

  return categories.flatMap(flatten);
}