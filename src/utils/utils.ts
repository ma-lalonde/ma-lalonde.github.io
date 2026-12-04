/** HTML for paragraphs and an optional bulleted list, from strings that may hold inline HTML. */
export const toHtml = (paragraphs: Array<string>, list?: Array<string>): string =>
  paragraphs.map((p) => `<p>${p}</p>`).join('') +
  (list ? `<ul>${list.map((item) => `<li>${item}</li>`).join('')}</ul>` : '');

/** Grid column classes for the `columns` prop shared by several widgets. */
export const getColumnsClass = (columns?: number, fallback = ''): string =>
  columns === 4
    ? 'xl:grid-cols-4 md:grid-cols-2'
    : columns === 3
      ? 'lg:grid-cols-3 sm:grid-cols-2'
      : columns === 2
        ? 'md:grid-cols-2'
        : fallback;
