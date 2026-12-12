import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/catalog";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/collection",
    ...getProducts().map((p) => `/product/${p.slug}`),
    "/contact",
    "/shipping-and-returns",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cookies",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "weekly", priority: p === "" ? 1 : 0.6 }));
}
