/**
 * Business information. Everything is null until supplied and verified by the
 * owner. Components hide or mark these as pending — never invent them.
 */
export const site = {
  name: "ANATOMIE Rouge #666",
  shortName: "ANATOMIE",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  legalEntity: null as string | null,
  email: null as string | null,
  phone: null as string | null,
  address: null as string | null,
  social: [] as { label: string; href: string }[],
};

/** Labels live in the dictionaries (nav.* and legal.*); paths are locale-free. */
export const navigation = [
  { key: "fragrance", href: "/product/anatomie-rouge-666" },
  { key: "collection", href: "/collection" },
  { key: "contact", href: "/contact" },
] as const;

export const legalLinks = [
  { key: "shipping", href: "/shipping-and-returns" },
  { key: "privacy", href: "/privacy-policy" },
  { key: "terms", href: "/terms-and-conditions" },
  { key: "cookies", href: "/cookies" },
] as const;
