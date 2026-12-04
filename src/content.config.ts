import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Project pages: src/content/projects/<lang>/<slug>.md. The slugs and their order are in src/data/projects.ts and
// src/i18n/locale-map.ts.
const projectCollection = defineCollection({
  loader: glob({ pattern: '*/*.md', base: 'src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
  }),
});

// Privacy policy: src/content/pages/<lang>/<slug>.mdx.
const pageCollection = defineCollection({
  loader: glob({ pattern: '*/*.mdx', base: 'src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

export const collections = {
  projects: projectCollection,
  pages: pageCollection,
};
