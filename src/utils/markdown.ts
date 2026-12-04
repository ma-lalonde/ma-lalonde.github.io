import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri';

import { frenchColons } from './typography';

type HastPlugin = NonNullable<SatteriProcessorOptions['hastPlugins']>[number];

// Heading ids as VitePress made them (the slugify of @mdit-vue/shared), so links to a section of a page keep working:
// accents dropped, every run of spaces and punctuation turned into one hyphen.
// eslint-disable-next-line no-control-regex -- control characters are what it removes
const rControl = /[\u0000-\u001f]/g;
const rSpecial = /[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'\u201C\u201D\u2018\u2019<>,.?/]+/g;
const rCombining = /[\u0300-\u036F]/g;

const slugify = (text: string): string =>
  text
    .normalize('NFKD')
    .replace(rCombining, '')
    .replace(rControl, '')
    .replace(rSpecial, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase();

export const headingIdsHastPlugin: HastPlugin = {
  name: 'vitepress-heading-ids',
  element: {
    filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
    visit: (node, ctx) => ctx.setProperty(node, 'id', slugify(ctx.textContent(node))),
  },
};

// The French pages of the content collections (src/content/<collection>/fr/).
const rFrenchContent = /\/src\/content\/[^/]+\/fr\//;

export const frenchColonsHastPlugin: HastPlugin = {
  name: 'french-colons',
  text: (node, ctx) => {
    if (!ctx.fileURL || !rFrenchContent.test(ctx.fileURL.pathname)) return;
    const value = frenchColons(node.value);
    if (value !== node.value) ctx.setField(node, 'value', value);
  },
};

export const lazyImagesHastPlugin: HastPlugin = {
  name: 'lazy-images',
  element: { filter: ['img'], visit: (node, ctx) => ctx.setProperty(node, 'loading', 'lazy') },
};
