import type { Product } from "@/types/product";

/**
 * Central product catalogue.
 *
 * Supplied by the business: bottle photography.
 * Drafted with the owner: description, fragrance family, notes, usage.
 * PENDING VERIFICATION — not yet supplied: volume, price, currency,
 * availability, concentration, ingredients (INCI list), packaging.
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
    // Fragrance story and notes drafted with the owner (Dec 2026).
    // Before launch, confirm they match the actual formula from the perfumer.
    description: {
      en: "A fragrance built like a body. It opens bright and metallic, like the first taste of blood on a bitten lip: blood orange, pink pepper and saffron. Beneath them, Turkish rose and orris settle into suede, warm as skin. What stays is dark and close: oud, labdanum and ambrette, the scent a body leaves behind.",
      ru: "Аромат, устроенный как тело. Он раскрывается ярко и металлически, как первый привкус крови на прикушенной губе: красный апельсин, розовый перец, шафран. Под ними турецкая роза и ирис оседают в замшу, тёплую, как кожа. Остаётся тёмное и близкое: уд, лабданум и амбретта, запах, который тело оставляет после себя.",
    },
    currency: null,
    images: [
      {
        src: "/images/product/anatomie-rouge-666.webp",
        alt: {
          en: "ANATOMIE Rouge #666 bottle: a skin-textured cube with stitched seams, an anatomical cross-section on top and a vertebra-shaped cap.",
          ru: "Флакон ANATOMIE Rouge #666: куб с текстурой кожи и хирургическими швами, анатомическим срезом сверху и крышкой в форме позвонка.",
        },
        width: 1090,
        height: 1302,
        cutout: true,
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
    fragranceFamily: { en: "Leather amber", ru: "Кожаный амбровый" },
    concentration: null,
    topNotes: [
      { en: "Blood orange", ru: "Красный апельсин" },
      { en: "Pink pepper", ru: "Розовый перец" },
      { en: "Saffron", ru: "Шафран" },
      { en: "Metallic accord", ru: "Металлический аккорд" },
    ],
    heartNotes: [
      { en: "Turkish rose", ru: "Турецкая роза" },
      { en: "Orris", ru: "Корень ириса" },
      { en: "Suede", ru: "Замша" },
    ],
    baseNotes: [
      { en: "Oud", ru: "Уд" },
      { en: "Labdanum", ru: "Лабданум" },
      { en: "Ambrette seed", ru: "Семена амбретты" },
      { en: "Benzoin", ru: "Бензоин" },
    ],
    ingredients: null,
    usage: {
      en: "Apply to pulse points: the wrists, the base of the throat, behind the ears. Don’t rub it in; let it settle on its own.",
      ru: "Нанесите на точки пульса: запястья, ямочку у основания шеи, за ушами. Не растирайте, дайте аромату раскрыться самому.",
    },
    packaging: null,
  },
];
