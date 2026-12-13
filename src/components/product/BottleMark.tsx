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
