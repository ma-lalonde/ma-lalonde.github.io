import fr from './fr';
import en from './en';
import { frenchColonsDeep } from '~/utils/typography';

export type Lang = 'fr' | 'en';
export type Strings = typeof fr;

const frTypeset = frenchColonsDeep(fr);

export const getStrings = (lang: Lang): Strings => (lang === 'en' ? en : frTypeset);
