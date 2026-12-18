This bilingual website is primarily in French. In case of difference between the content of each language, French has priority over English.

# Agent instructions

The consulting site of Marc-Antoine Lalonde, built from the AstroWind template (Astro 7, Tailwind CSS 4, static
output). README.md says how to run, build, add an article and deploy.

## Do

- Write French first, in Quebec French, and translate the English from it, never the other way.
- Use Quebec terms: "soumission" for a quote ("devis" means specifications here), "courriel", "infolettre", "fin de
  semaine". Check a doubtful word or rule in the OQLF's Banque de dépannage linguistique.
- Follow Quebec typography: a space before ":", none before "?", "!" or ";", amounts as "150 $" and French
  quotation marks « » in French text.
- Put every visible text outside the Markdown pages in `src/i18n/fr.ts` and `src/i18n/en.ts`, and keep both files in
  step. Articles and the privacy policy live in `src/content/` in both languages.
- Give every new page a French and an English address in `src/i18n/locale-map.ts`; keep existing addresses and heading
  ids, other sites link to them.
- Colours come from the tokens in `src/components/CustomStyles.astro` (light and dark); check contrast in both themes
  after a change.
- Run `npm run build` and `npm run check` after a change.

## Do not

- Add a cookie, an external embed or a tracking script other than the Umami one the deploy workflow configures.
- Use `ClientRouter` or view transitions: the theme script assumes full page loads.
- Write the e-mail address in a page: use `EmailLink`.
- Use em dashes or smart quotes.
- Change `LICENSE.md`: it holds the AstroWind copyright notice the MIT licence requires.
