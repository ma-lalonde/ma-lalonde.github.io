# ma-lalonde.dev

The consulting site of Marc-Antoine Lalonde at `https://ma-lalonde.dev`, in French (`/`) and English (`/en/`): home,
offers, articles, grants (with the grant selector), contact and privacy policy.

It is a static site built from the [AstroWind](https://github.com/arthelokyo/astrowind) template (MIT licence, see
`LICENSE.md`) with Astro 7, Tailwind CSS 4 and one Vue island (the grant selector).

## Run and build

Requires Node 22.12 or later.

    npm ci
    npm run dev       # http://localhost:4321
    npm run build     # writes dist/
    npm run preview   # serves dist/
    npm run check     # astro check, ESLint and Prettier
    npm run fix       # ESLint and Prettier fixes

## Layout

- `src/pages/`: one route file per address. French pages sit at the root (`offres.astro`, `articles/[slug].astro`),
  English pages under `en/`. Each route renders a view from `src/views/` with its language. `build.format: 'preserve'`
  writes `offres.astro` as `offres.html`, the file GitHub Pages serves for `/offres`.
- `src/i18n/fr.ts`, `src/i18n/en.ts`: every visible text outside the Markdown pages, the navigation and the page
  metadata. Strings that hold a link are HTML.
- `src/i18n/locale-map.ts`: the French and English address of every page. The language toggle, the canonical and
  `hreflang` links and the redirects (the other language's slug under each prefix, and moved pages) come from it.
- `src/content/articles/<fr|en>/`: the articles in Markdown. The frontmatter holds the title, a `tag` (project,
  client, lesson or guide), a `date` that orders the list newest first and is never shown, and the `image` or `icon`
  of the card. Heading ids follow the slug rules of the former site (`src/utils/markdown.ts`), so links to a section
  keep working.
- `src/content/pages/<fr|en>/`: the privacy policy (MDX, for the e-mail link component).
- `src/data/grants/`: the grant programs, the territories and the matching logic of the grant selector
  (`src/components/GrantSelector.vue`). The "Verified on" date of the grants page is the oldest `verified` date of the
  programs, computed at build.
- `src/components/CustomStyles.astro`: the colour tokens of the light and the dark theme, with their contrast ratios.
- `src/components/EmailLink.astro`: an e-mail link whose address is put together in the browser.
- `vendor/integration/`: the AstroWind integration that reads `src/config.yaml`.
- `public/`: images and PDFs served as they are.

## Add an article

1. Copy a template to `src/content/articles/fr/<slug>.md` (`templates/etude-de-cas.md` for a client mandate,
   `templates/lecon.md` for a lesson learned) and write the English article in
   `src/content/articles/en/<slug>.md`, with the same slug. Set `tag`, `date` and `image` (or `icon`) in the
   frontmatter.
2. Add `'/articles/<slug>': '/en/articles/<slug>'` to `frToEn` in `src/i18n/locale-map.ts`; the build fails without
   it.

## Analytics

The site counts visits with a self-hosted Umami instance when both `UMAMI_SCRIPT_URL` and `UMAMI_WEBSITE_ID` are set
at build time (repository variables in the deploy workflow). Without them no script is added.

## Deploy

`.github/workflows/deploy.yml` builds on every push to `main`, adds `dist/.nojekyll` and publishes `dist/` to GitHub
Pages.
