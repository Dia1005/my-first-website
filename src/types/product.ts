import type { Localized } from "@/i18n/config";

/**
 * Product model. Every commercial fact is nullable: `null` means
 * "not yet supplied by the business" and the UI must render it as pending,
 * never substitute an invented value.
 */
export type Availability = "in_stock" | "out_of_stock" | "unknown";

export type ProductVariant = {
  id: string;
  /** e.g. "50 ml" — only once verified. */
  volume: string | null;
  /** Integer minor currency units (cents). Never floats. */
  priceMinor: number | null;
  availability: Availability;
};

export type ProductImage = {
  src: string;
  alt: Localized;
  width: number;
  height: number;
  /** True when the photo is cut out on a transparent background. */
  cutout?: boolean;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  /** Short brand line. Creative copy, not a product claim. */
  tagline: Localized;
  /** Verified product description, in every language. */
  description: Localized | null;
  /** ISO 4217 code, e.g. "EUR". Null until the business confirms it. */
  currency: string | null;
  /** Real bottle photography only. Empty until supplied. */
  images: ProductImage[];
  variants: ProductVariant[];
  fragranceFamily: Localized | null;
  concentration: Localized | null;
  topNotes: Localized[];
  heartNotes: Localized[];
  baseNotes: Localized[];
  ingredients: Localized | null;
  usage: Localized | null;
  packaging: Localized | null;
};
