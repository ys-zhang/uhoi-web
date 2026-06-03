export interface Category {
  id: number;
  code: string;
  name: string;
  description: string;
  count: number;
}

export const categories: Category[] = [
  { id: 18, code: 'NCAD', name: 'Nucleic Acid', description: 'Features of genes and transcripts annotated with ENSG and HGNC identifiers.', count: 32083 },
  { id: 15, code: 'PRTM', name: 'Proteome', description: 'Protein-level metrics referenced against UniProt knowledgebase entries.', count: 16217 },
  { id: 11, code: 'MTBM', name: 'Metabolome', description: 'Metabolite measures linked to HMDB, PubChem, and Lipid Maps databases.', count: 2030 },
  { id: 7, code: 'ICPC', name: 'Immunological Cell Phenotyping Characteristics', description: 'Proportions and phenotyping of immune cell subsets within the total population of circulating cells.', count: 1346 },
  { id: 12, code: 'IMMC', name: 'Integrated Multidimensional Microbiome Characteristics', description: 'Multidimensional features of gut microbiome composition, diversity, and relative abundance of taxa.', count: 1255 },
  { id: 14, code: 'MRTM', name: 'Multidimensional Radiomic Texture and Morphology', description: 'Quantitative imaging features describing tumor texture, shape, and morphological patterns from radiological scans.', count: 856 },
  { id: 17, code: 'OMMT', name: 'Ocular Multimodal Metrics', description: 'Comprehensive measurements of eye health, including retinal structure, intraocular pressure, and visual function.', count: 841 },
  { id: 1, code: 'CSPC', name: 'Comprehensive Systemic Physiological Characteristics', description: 'Broad set of systemic physiological measures reflecting overall bodily function and vital signs.', count: 677 },
  { id: 16, code: 'APFG', name: 'Auditory Physiological Function', description: 'Metrics of auditory system function, including hearing sensitivity and response to auditory stimuli.', count: 584 },
  { id: 4, code: 'BCSM', name: 'Body Composition and Skeletal Metrics', description: 'Body composition metrics like fat and muscle mass, alongside skeletal size and bone density measurements.', count: 555 },
  { id: 10, code: 'HEQN', name: 'Health Questionnaire', description: 'Self-reported personal hygiene habits, lifestyle behaviors, and subjective health perceptions.', count: 444 },
  { id: 8, code: 'PPSF', name: 'Physiological Performance and Structural Features', description: 'Physical capability metrics, performance tests, and structural integrity of musculoskeletal components.', count: 297 },
  { id: 3, code: 'SAEC', name: 'Sleep Architecture and Event Characteristics', description: 'Characteristics of sleep architecture, including sleep stage patterns and specific events like apneas.', count: 277 },
  { id: 19, code: 'VAPF', name: 'Vocal Acoustics and Perturbation Features', description: 'Acoustic properties of voice, including pitch, jitter, shimmer, and other perturbation analysis metrics.', count: 181 },
  { id: 2, code: 'CFLD', name: 'Craniofacial Linear Distances', description: 'Linear distance measurements between key craniofacial landmarks, defining facial morphology and structure.', count: 171 },
  { id: 9, code: 'BCPT', name: 'Behavioral and Cognitive-Psychological Traits', description: 'Behavioral tendencies, cognitive performance scores, and psychological assessment profile characteristics.', count: 148 },
  { id: 13, code: 'MASP', name: 'Macrostructural Anatomy and Signal Properties', description: 'Macroscale anatomical structures, volumetric measures, and fundamental signal intensity properties from medical imaging.', count: 142 },
  { id: 6, code: 'CECC', name: 'Cardiac Electrophysiological Characteristics', description: 'Electrical activity of the heart, including rhythm, conduction, and intervals from electrocardiogram (ECG) data.', count: 98 },
  { id: 5, code: 'BCHC', name: 'Biochemistry and Hematology Characteristics', description: 'Standard clinical laboratory test results from blood and urine, covering biochemistry and hematology panels.', count: 95 },
];

export const totalCount = categories.reduce((sum, cat) => sum + cat.count, 0);
export const categoryCount = categories.length;

export function getCategoryById(id: number): Category | undefined {
  return categories.find(cat => cat.id === id);
}

export function getCategoriesSortedByCount(): Category[] {
  return [...categories].sort((a, b) => b.count - a.count);
}

export function getCategoriesSortedById(): Category[] {
  return [...categories].sort((a, b) => a.id - b.id);
}
