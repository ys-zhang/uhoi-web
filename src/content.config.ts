import { defineCollection } from "astro:content";
import { UhoiTermSchema } from "./data/uhoi";


// Note: Using src/data/uhoi.ts for data fetching instead of content collection loader
// This module provides the schema for type validation and reuse

const uhoiTermCollection = defineCollection({
  schema: UhoiTermSchema,
});
