import z from "astro/zod";

export const UhoiTermSchema = z.object({
  id: z.string(),
  mpsRef: z.string(),
  uhoiCode: z.string(),
  conceptCategory: z.string(),
  conceptSubcategory: z.string().optional(),
  categoryMpsRef: z.string(),
  subcategoryMpsRef: z.string().optional(),
  term: z.string(),
  description: z.string().default(""),
  measurementCode: z.string().optional(),
  type: z.string().optional(),
  unit: z.string().optional(),
  logicId: z.string().optional(),
  variableId: z.string().optional(),
});

export type UhoiTerm = z.infer<typeof UhoiTermSchema>;

const API_URL = "http://localhost:63320/uhoi/nodes/uhoi-term";

export async function fetchUhoiTerms(): Promise<UhoiTerm[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch uhoi terms: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Expected array response from uhoi API");
  }

  return data.map((item: unknown) => UhoiTermSchema.parse(item));
}

export async function getUhoiTermById(id: string): Promise<UhoiTerm | null> {
  const terms = await fetchUhoiTerms();
  return terms.find(t => t.id === id) || null;
}

export async function getUhoiTermsByCategory(category: string): Promise<UhoiTerm[]> {
  const terms = await fetchUhoiTerms();
  return terms.filter(t => t.conceptCategory === category);
}

export async function searchUhoiTerms(query: string): Promise<UhoiTerm[]> {
  const terms = await fetchUhoiTerms();
  const lowerQuery = query.toLowerCase();
  return terms.filter(t =>
    t.term.toLowerCase().includes(lowerQuery) ||
    t.uhoiCode.toLowerCase().includes(lowerQuery) ||
    t.description.toLowerCase().includes(lowerQuery)
  );
}