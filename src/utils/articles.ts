import { getCollection, type CollectionEntry } from 'astro:content';

import type { ArticleTag } from '~/content.config';
import type { Lang } from '~/i18n';
import { pairOf } from '~/i18n/locale-map';

export interface ArticleCard {
  title: string;
  description?: string;
  href: string;
  tag: ArticleTag;
  image?: string;
  icon?: string;
}

export const articlesIndexPath = (lang: Lang): string => (lang === 'fr' ? '/articles/' : '/en/articles/');

/** The address of an article; fails the build when src/i18n/locale-map.ts does not pair it with the other language. */
export const articlePath = (entry: CollectionEntry<'articles'>): string => {
  const [lang, slug] = entry.id.split('/') as [Lang, string];
  const path = `${articlesIndexPath(lang)}${slug}`;
  const pair = pairOf(path);
  if (!pair.fr || !pair.en) throw new Error(`Add ${path} to frToEn in src/i18n/locale-map.ts`);
  return path;
};

/** The articles of a language, newest first. */
export const getArticleEntries = async (lang: Lang): Promise<Array<CollectionEntry<'articles'>>> =>
  (await getCollection('articles', ({ id }) => id.startsWith(`${lang}/`))).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || a.data.title.localeCompare(b.data.title)
  );

/** The cards of a language's articles, newest first. */
export const getArticleCards = async (lang: Lang): Promise<Array<ArticleCard>> =>
  (await getArticleEntries(lang)).map((entry) => {
    const { title, description, tag, image, icon } = entry.data;
    return { title, description, href: articlePath(entry), tag, image, icon };
  });
