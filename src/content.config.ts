import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Articles: src/content/articles/<lang>/<slug>.md, their addresses in src/i18n/locale-map.ts. `date` orders the
// articles (newest first) and is never shown; `image` (under public/) or `icon` illustrates the card.
export const ARTICLE_TAGS = ['project', 'client', 'lesson', 'guide'] as const;
export type ArticleTag = (typeof ARTICLE_TAGS)[number];

const articleCollection = defineCollection({
  loader: glob({ pattern: '*/*.md', base: 'src/content/articles' }),
  schema: z
    .object({
      title: z.string(),
      description: z.string().optional(),
      tag: z.enum(ARTICLE_TAGS),
      date: z.coerce.date(),
      image: z.string().optional(),
      icon: z.string().optional(),
    })
    .refine(({ image, icon }) => Boolean(image) !== Boolean(icon), { message: 'Give an article an image or an icon.' }),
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
  articles: articleCollection,
  pages: pageCollection,
};
