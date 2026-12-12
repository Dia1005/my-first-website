import type { Product } from "@/types/product";

/**
 * Central product catalogue.
 *
 * Bottle photography: supplied by the business.
 * PENDING VERIFICATION — none of the following has been supplied yet:
 * volume, price, currency, availability, fragrance family,
 * concentration, notes, ingredients, usage, packaging.
 * Fill these in only with information confirmed by the business, in every
 * language (see Localized in i18n/config.ts).
 */
export const products: Product[] = [
  {
    id: "anatomie-rouge-666",
    slug: "anatomie-rouge-666",
    // Written as on the bottle; never translated. The non-breaking space
    // keeps "Rouge #666" together when the name wraps.
    name: "ANATOMIE Rouge\u00A0#666",
    tagline: {
      en: "Enter a different kind of desire.",
      ru: "Погрузитесь в желание иного рода.",
    },
    description: null,
    currency: null,
    images: [
      {
        src: "/images/product/anatomie-rouge-666.jpg",
        alt: {
          en: "ANATOMIE Rouge #666 bottle: a skin-textured cube with stitched seams, an anatomical cross-section on top and a vertebra-shaped cap.",
          ru: "Флакон ANATOMIE Rouge #666: куб с текстурой кожи и хирургическими швами, анатомическим срезом сверху и крышкой в форме позвонка.",
        },
        width: 896,
        height: 1120,
      },
    ],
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
