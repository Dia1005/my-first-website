import { products } from "@/data/products";
import type { Product, ProductVariant } from "@/types/product";

export function getProducts(): Product[] {
  return products;
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getVariant(product: Product, variantId: string): ProductVariant | undefined {
  return product.variants.find((v) => v.id === variantId);
}

/** A variant can be sold only when price, currency and stock are all verified. */
export function isPurchasable(product: Product, variant: ProductVariant): boolean {
  return (
    variant.priceMinor !== null &&
    Number.isInteger(variant.priceMinor) &&
    product.currency !== null &&
    variant.availability === "in_stock"
  );
}

export type PurchaseBlocker = "price" | "soldOut" | "availability";

/** Why a variant can't be bought yet; the UI maps the key to localized text. */
export function purchaseBlocker(product: Product, variant: ProductVariant): PurchaseBlocker | null {
  if (variant.priceMinor === null || product.currency === null) return "price";
  if (variant.availability === "out_of_stock") return "soldOut";
  if (variant.availability === "unknown") return "availability";
  return null;
}

/** Lowest verified price across variants, for cards and summaries. */
export function displayPrice(product: Product): number | null {
  const prices = product.variants
    .map((v) => v.priceMinor)
    .filter((p): p is number => p !== null);
  return prices.length ? Math.min(...prices) : null;
}
