import translatedPages from './translated-pages.json';

export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

/** Pages without a translation, and the x-default of the others, are in this language. */
export const defaultLocale: Locale = 'es';

export const homePaths = { es: '/', en: '/en/' } as const satisfies Record<Locale, string>;
export const openGraphLocales: Record<Locale, string> = { es: 'es_CO', en: 'en_US' };

/** The same page in every language, or undefined if it is not translated. Paths have both slashes. */
export function getTranslations(path: string): Record<Locale, string> | undefined {
  return translatedPages.find((page) => locales.some((locale) => page[locale] === path));
}

/** Values of hreflang for a page. */
export function hreflangs(path: string): Record<string, string> | undefined {
  const translations = getTranslations(path);
  return translations && { ...translations, 'x-default': translations[defaultLocale] };
}
