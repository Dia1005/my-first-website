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
  alt: string;
  width: number;
  height: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  /** Short brand line. Creative copy, not a product claim. */
  tagline: string;
  /** Verified product description. */
  description: string | null;
  /** ISO 4217 code, e.g. "EUR". Null until the business confirms it. */
  currency: string | null;
  /** Real bottle photography only. Empty until supplied. */
  images: ProductImage[];
  variants: ProductVariant[];
  fragranceFamily: string | null;
  concentration: string | null;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  ingredients: string | null;
  usage: string | null;
  packaging: string | null;
};
