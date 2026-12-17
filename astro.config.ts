import path from 'path';
import { fileURLToPath } from 'url';

import { defineConfig, fontProviders } from 'astro/config';

import { satteri } from '@astrojs/markdown-satteri';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import vue from '@astrojs/vue';
import icon from 'astro-icon';
import compress from 'astro-compress';

import astrowind from './vendor/integration';

import { redirects } from './src/i18n/locale-map';
import { frenchColonsHastPlugin, headingIdsHastPlugin, lazyImagesHastPlugin } from './src/utils/markdown';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  output: 'static',

  // `offres.astro` becomes `offres.html` and `articles/index.astro` becomes `articles/index.html`: the files GitHub
  // Pages serves for `/offres` and `/articles/`.
  build: { format: 'preserve' },
  trailingSlash: 'ignore',

  // Old and other-language addresses of a page, as static redirect pages.
  redirects,

  // Native Fonts API: self-hosts + subsets + preloads Inter and generates
  // metric-adjusted fallbacks. Injected via <Font /> in Layout.astro and
  // consumed through the `--font-inter` CSS variable in CustomStyles.astro.
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Inter',
      cssVariable: '--font-inter',
      weights: ['100 900'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['sans-serif'],
    },
  ],

  integrations: [
    sitemap(),
    mdx(),
    vue(),
    icon({
      include: {
        tabler: ['*'],
      },
    }),

    compress({
      // csso off on purpose: its parser doesn't understand the media range
      // syntax Tailwind v4 emits for breakpoints (`@media (width>=48rem)`) and
      // silently drops every one of those blocks, so the site renders as if
      // all `md:`/`lg:` classes were missing. lightningcss parses it correctly.
      CSS: { csso: false, lightningcss: { minify: true } },
      // Comments and one space of each whitespace run stay: the grant selector's server HTML must match what Vue
      // renders in the browser (its `<!--v-if-->` markers and the spaces around its text) for hydration to work.
      HTML: {
        'html-minifier-terser': {
          removeAttributeQuotes: false,
          removeComments: false,
          conservativeCollapse: true,
        },
      },
      Image: false,
      JavaScript: true,
      SVG: false,
      Logger: 1,
    }),

    astrowind({
      config: './src/config.yaml',
    }),
  ],

  markdown: {
    // Straight quotes and apostrophes stay as written; see src/utils/markdown.ts for the plugins.
    processor: satteri({
      features: { smartPunctuation: false },
      hastPlugins: [headingIdsHastPlugin, frenchColonsHastPlugin, lazyImagesHastPlugin],
    }),
  },

  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
      },
    },
  },
});
