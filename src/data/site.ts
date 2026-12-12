/**
 * Business information. Everything is null until supplied and verified by the
 * owner. Components hide or mark these as pending — never invent them.
 */
export const site = {
  name: "ANATOMIE Rouge № 666",
  shortName: "ANATOMIE",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  title: "ANATOMIE Rouge № 666 | A Darker Side of Fragrance",
  description:
    "Discover ANATOMIE Rouge № 666, an unconventional fragrance experience shaped by dark aesthetics, sensuality and experimental luxury.",
  legalEntity: null as string | null,
  email: null as string | null,
  phone: null as string | null,
  address: null as string | null,
  social: [] as { label: string; href: string }[],
};

export const navigation = [
  { label: "The fragrance", href: "/product/anatomie-rouge-666" },
  { label: "Collection", href: "/collection" },
  { label: "Contact", href: "/contact" },
];

export const legalLinks = [
  { label: "Shipping & returns", href: "/shipping-and-returns" },
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Terms & conditions", href: "/terms-and-conditions" },
  { label: "Cookies", href: "/cookies" },
];
