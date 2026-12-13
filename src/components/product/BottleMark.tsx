"use client";

import Image from "next/image";
import { useI18n } from "@/i18n/I18nProvider";
import type { Product } from "@/types/product";

/**
 * Shows real bottle photography when supplied. Until then, a deliberately
 * abstract placeholder: no invented bottle, just the brand mark in a lit void.
 */
export function BottleMark({
  product,
  className = "",
  small,
  priority,
  sizes = "(min-width: 1024px) 40vw, 90vw",
}: {
  product: Product;
  className?: string;
  small?: boolean;
  priority?: boolean;
  sizes?: string;
}) {
  const { lang, t } = useI18n();
  const img = product.images[0];
  if (img?.cutout) {
    // Transparent cut-out: the bottle stands on the page itself, with a soft
    // contact shadow instead of a backdrop.
    return (
      <div className={`relative ${className}`}>
        {!small && (
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-[3%] left-1/2 h-[7%] w-[78%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-2xl"
          />
        )}
        <Image
          src={img.src}
          alt={img.alt[lang]}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-contain ${small ? "p-1" : "p-[6%] drop-shadow-[0_28px_22px_rgb(0_0_0/0.5)]"}`}
        />
      </div>
    );
  }
  if (img) {
    return (
      <div className={`relative overflow-hidden bg-deep ${className}`}>
        <Image src={img.src} alt={img.alt[lang]} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  const dev = process.env.NODE_ENV !== "production";
  return (
    <div
      role="img"
      aria-label={t.product.photoSoonLabel(product.name)}
      data-placeholder="product-photography"
      className={`relative grid place-items-center overflow-hidden bg-deep ${className}`}
      style={{
        background:
          "radial-gradient(ellipse 55% 45% at 50% 58%, rgb(141 16 27 / 0.55), rgb(65 10 18 / 0.35) 45%, transparent 75%), var(--color-deep)",
      }}
    >
      <span aria-hidden className="absolute inset-y-[12%] left-1/2 w-px bg-crimson/70 shadow-[0_0_14px_rgb(181_31_43/0.8)]" />
      <span aria-hidden className={`didone relative bg-deep/0 text-bone ${small ? "text-sm" : "text-[clamp(2rem,5vw,4.5rem)]"}`}>
        #666
      </span>
      {!small && (
        <span
          aria-hidden
          className={`absolute bottom-5 left-5 right-5 text-center text-xs text-ash ${
            dev ? "outline outline-1 outline-dashed outline-blood/70 outline-offset-4" : ""
          }`}
        >
          {t.product.photoSoon}
        </span>
      )}
    </div>
  );
}
