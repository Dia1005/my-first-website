import type { Product } from "@/types/product";

/**
 * Central product catalogue.
 *
 * PENDING VERIFICATION — none of the following has been supplied yet:
 * bottle photography, volume, price, currency, availability, fragrance family,
 * concentration, notes, ingredients, usage, packaging.
 * Fill these in only with information confirmed by the business.
 */
export const products: Product[] = [
  {
    id: "anatomie-rouge-666",
    slug: "anatomie-rouge-666",
    // Non-breaking space keeps "№ 666" together when the name wraps.
    name: "ANATOMIE Rouge №\u00A0666",
    tagline: "Enter a different kind of desire.",
    description: null,
    currency: null,
    images: [],
    variants: [
      {
        id: "default",
        volume: null,
        priceMinor: null,
        availability: "unknown",
      },
    ],
    fragranceFamily: null,
    concentration: null,
    topNotes: [],
    heartNotes: [],
    baseNotes: [],
    ingredients: null,
    usage: null,
    packaging: null,
  },
];
