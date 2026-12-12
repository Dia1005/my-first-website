export const locales = ["en", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
/** Remembers an explicit language choice made with the switcher. */
export const LOCALE_COOKIE = "anatomie.lang";

/** Text that exists in every supported language. */
export type Localized = Record<Locale, string>;

export const hasLocale = (value: string | undefined | null): value is Locale =>
  !!value && (locales as readonly string[]).includes(value);

/** "/collection" → "/ru/collection". Hash-only and external links pass through. */
export function localePath(lang: Locale, path: string): string {
  if (!path.startsWith("/")) return path;
  return `/${lang}${path === "/" ? "" : path}`;
}

/** "/ru/collection" → "/collection". */
export function stripLocale(pathname: string): string {
  const seg = pathname.split("/")[1];
  return hasLocale(seg) ? pathname.slice(seg.length + 1) || "/" : pathname;
}

export const pick = (text: Localized, lang: Locale) => text[lang];

/** hreflang alternates for a locale-free path. */
export function languageAlternates(path: string) {
  return {
    ...Object.fromEntries(locales.map((l) => [l, localePath(l, path)])),
    "x-default": localePath(defaultLocale, path),
  };
}
