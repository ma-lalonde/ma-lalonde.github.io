import { getEntry } from 'astro:content';

import { projects } from '~/data/projects';
import type { Lang } from '~/i18n';
import { localePath } from '~/i18n/locale-map';

export interface ProjectLink {
  title: string;
  href: string;
  image?: string;
  icon?: string;
}

/** The project pages of a language, in navigation order, with their titles from the Markdown frontmatter. */
export const getProjectLinks = (lang: Lang): Promise<Array<ProjectLink>> =>
  Promise.all(
    projects.map(async ({ slug, image, icon }) => {
      const href = localePath(lang, `/projets/${slug}`);
      const id = `${lang}/${href.split('/').pop()}`;
      const entry = await getEntry('projects', id);
      if (!entry) throw new Error(`Missing project page: src/content/projects/${id}.md`);
      return { title: entry.data.title, href, image, icon };
    })
  );
