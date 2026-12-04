import type { HTMLAttributes } from 'astro/types';

export interface MetaData {
  title?: string;
  /** Use `title` as the whole <title>, without the template of src/config.yaml. */
  ignoreTitleTemplate?: boolean;
  description?: string;
  /** Address of the page, as in src/i18n/locale-map.ts: canonical URL, `hreflang` pair and language switch. */
  path?: string;
  noindex?: boolean;
}

export interface Headline {
  /** Id of the title, for `#id` links. */
  id?: string;
  title?: string;
  subtitle?: string;
  classes?: Record<string, string>;
}

export interface Item {
  id?: string;
  title?: string;
  description?: string;
  icon?: string;
}

export interface CallToAction extends Omit<HTMLAttributes<'a'>, 'slot'> {
  variant?: 'primary' | 'secondary';
  text?: string;
  icon?: string;
}
