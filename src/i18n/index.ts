/**
 * Two languages: Russian (default, at /) and English (under /en/).
 * The locale is read from the URL, so every page is still a plain static file.
 */
export const LOCALES = ['ru', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

/** Copy that exists in both languages. */
export type Localized<T> = Record<Locale, T>;

const EN_PREFIX = /^\/en(?=\/|$)/;

export const localeFromPath = (pathname: string): Locale => (EN_PREFIX.test(pathname) ? 'en' : 'ru');

/** The same page without the language prefix: /en/work/ → /work/ */
export const stripLocale = (pathname: string) => pathname.replace(EN_PREFIX, '') || '/';

/** An internal path in the given language: ('/work/', 'en') → '/en/work/'. Hashes are kept. */
export const localizePath = (path: string, locale: Locale) => {
  if (locale === 'ru' || !path.startsWith('/')) return path;
  return path === '/' ? '/en/' : `/en${path}`;
};

/** Locale + helpers for a component: `const { l, href } = i18n(Astro.url);` */
export const i18n = (url: URL) => {
  const l = localeFromPath(url.pathname);
  return { l, href: (path: string) => localizePath(path, l) };
};

export const HTML_LANG: Localized<string> = { ru: 'ru', en: 'en' };
export const OG_LOCALE: Localized<string> = { ru: 'ru_RU', en: 'en_US' };
