export const frToEn: Record<string, string> = {
  '/': '/en/',
  '/offres': '/en/offers',
  '/contact': '/en/contact',
  '/confidentialite': '/en/privacy',
  '/subventions': '/en/grants',
  '/articles/': '/en/articles/',
  '/articles/catena': '/en/articles/catena',
  '/articles/chocolate': '/en/articles/chocolate',
  '/articles/connaxio': '/en/articles/connaxio',
  '/articles/drones': '/en/articles/drones',
  '/articles/sbquantum-qmsat': '/en/articles/sbquantum-qmsat',
  '/articles/human-garage': '/en/articles/human-garage',
  '/articles/west-coast-fungi': '/en/articles/west-coast-fungi',
  '/articles/revolutionnez': '/en/articles/revolutionnez',
};

export const enToFr: Record<string, string> = Object.fromEntries(Object.entries(frToEn).map(([fr, en]) => [en, fr]));

// The other language's slug under each language prefix: `/en/offres` and `/offers`.
const localeAliases: Record<string, string> = (() => {
  const aliases: Record<string, string> = {};
  for (const [fr, en] of Object.entries(frToEn)) {
    if (fr === '/' || en === '/en/') continue;
    const enSlug = en.replace(/^\/en/, '');
    if (enSlug === fr) continue;
    aliases[`/en${fr}`] = en;
    aliases[enSlug] = fr;
  }
  return aliases;
})();

// Pages that moved: their old address stays as a redirect, with the other language's slug under each prefix.
// Each row is the old French address, the old English address and the article that replaces them.
const movedPages: Array<[string, string, string]> = [
  ['/projets/', '/en/projects/', 'index'],
  ['/projets/catena', '/en/projects/catena', 'catena'],
  ['/projets/chocolate', '/en/projects/chocolate', 'chocolate'],
  ['/projets/connaxio', '/en/projects/connaxio', 'connaxio'],
  ['/projets/drones', '/en/projects/drones', 'drones'],
  ['/projets/sbquantum-qmsat', '/en/projects/sbquantum-qmsat', 'sbquantum-qmsat'],
  ['/projets/mandats', '/en/projects/work', 'index'],
  ['/projets/quantum-magnetometer', '/en/projects/quantum-magnetometer', 'sbquantum-qmsat'],
];

const moved: Record<string, string> = {};
for (const [oldFr, oldEn, article] of movedPages) {
  const fr = article === 'index' ? '/articles/' : `/articles/${article}`;
  const en = frToEn[fr];
  moved[oldFr] = fr;
  moved[oldEn] = en;
  moved[`/en${oldFr}`] = en;
  moved[oldEn.replace(/^\/en/, '')] = fr;
}

/**
 * Every alias and moved page, each pointing straight at the page that exists. Fed to Astro's `redirects`; a folder
 * address (`/projects/`) becomes `<folder>/index`, written as `<folder>/index.html`, which GitHub Pages serves for it.
 */
export const redirects: Record<string, string> = Object.fromEntries(
  Object.entries({ ...localeAliases, ...moved }).map(([from, to]) => [from.replace(/\/$/, '/index'), moved[to] ?? to])
);

/** The address of a page in a language, from its French address. */
export const localePath = (lang: 'fr' | 'en', frPath: string): string => (lang === 'fr' ? frPath : frToEn[frPath]);

/** The French and the English address of a page, from either one. */
export const pairOf = (path: string): { fr?: string; en?: string } =>
  path === '/en/' || path.startsWith('/en/') ? { fr: enToFr[path], en: path } : { fr: path, en: frToEn[path] };
