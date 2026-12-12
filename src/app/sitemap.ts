import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/catalog";
import { site } from "@/data/site";
import { languageAlternates, locales, localePath } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/collection",
    ...getProducts().map((p) => `/product/${p.slug}`),
    "/contact",
    "/shipping-and-returns",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cookies",
  ];
  const abs = (alts: Record<string, string>) =>
    Object.fromEntries(Object.entries(alts).map(([k, v]) => [k, `${site.url}${v}`]));
  return paths.flatMap((p) =>
    locales.map((lang) => ({
      url: `${site.url}${localePath(lang, p)}`,
      changeFrequency: "weekly" as const,
      priority: p === "/" ? 1 : 0.6,
      alternates: { languages: abs(languageAlternates(p)) },
    })),
  );
}
