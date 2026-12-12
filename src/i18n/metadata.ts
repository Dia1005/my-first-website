import type { Metadata } from "next";
import { languageAlternates, localePath, type Locale } from "./config";
import { site } from "@/data/site";

/** Canonical + hreflang for a locale-free path such as "/collection". */
export function pageMetadata(lang: Locale, path: string, extra: Metadata = {}): Metadata {
  return {
    ...extra,
    alternates: { canonical: localePath(lang, path), languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: lang === "ru" ? "ru_RU" : "en_GB",
      // A page-level openGraph replaces the layout's, so restate the shared image.
      images: [{ url: localePath(lang, "/opengraph-image"), width: 1200, height: 630, alt: site.name }],
      ...(extra.openGraph ?? {}),
      url: localePath(lang, path),
    },
  };
}
