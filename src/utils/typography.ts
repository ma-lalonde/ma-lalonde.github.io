// French puts a space before a colon. Rendering that space as a non-breaking one keeps a line from starting with the
// colon; the sources keep a plain space.

const rColonSpace = / :(?=\s|$)/g;

export const frenchColons = (text: string): string => text.replace(rColonSpace, ' :');

/** Applies `frenchColons` to every string inside a value (objects and arrays, deep). */
export const frenchColonsDeep = <T>(value: T): T => {
  if (typeof value === 'string') return frenchColons(value) as T;
  if (Array.isArray(value)) return value.map(frenchColonsDeep) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, frenchColonsDeep(item)])) as T;
  }
  return value;
};
