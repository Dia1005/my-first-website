import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { locales } from "@/i18n/config";

export default function robots(): MetadataRoute.Robots {
  const privatePaths = ["/cart", "/checkout", "/order-confirmation"];
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", ...privatePaths, ...locales.flatMap((l) => privatePaths.map((p) => `/${l}${p}`))],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
