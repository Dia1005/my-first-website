"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/types/product";
import { purchaseBlocker } from "@/lib/catalog";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { Price } from "@/components/ui/Price";
import { useCart } from "@/components/cart/CartProvider";
import { useI18n } from "@/i18n/I18nProvider";

export function AddToCartButton({
  product,
  variantId,
  quantity,
  className = "",
}: {
  product: Product;
  variantId: string;
  quantity: number;
  className?: string;
}) {
  const { add } = useCart();
  const { t } = useI18n();
  const variant = product.variants.find((v) => v.id === variantId)!;
  const blocker = purchaseBlocker(product, variant);
  return (
    <button
      type="button"
      className={`btn btn-primary ${className}`}
      disabled={Boolean(blocker)}
      aria-describedby={blocker ? `blocker-${product.slug}` : undefined}
      onClick={() => add(product.slug, variantId, quantity)}
    >
      {t.product.addToCart}
    </button>
  );
}

export function PurchasePanel({ product, headingLevel = "h2" }: { product: Product; headingLevel?: "h1" | "h2" }) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [qty, setQty] = useState(1);
  const variant = product.variants.find((v) => v.id === variantId)!;
  const blocker = purchaseBlocker(product, variant);
  const { lang, t, href } = useI18n();
  const H = headingLevel;
  return (
    <div className="flex flex-col gap-8">
      <div>
        <H className="didone text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.05]">{product.name}</H>
        <p className="prose-serif mt-4">{product.tagline[lang]}</p>
      </div>
      <p className="text-2xl tabular-nums">
        <Price minor={variant.priceMinor} currency={product.currency} />
      </p>

      {product.variants.length > 1 && (
        <fieldset>
          <legend className="meta mb-3">{t.product.size}</legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <label
                key={v.id}
                className="cursor-pointer border border-iron px-4 py-2 text-sm has-[:checked]:border-bone has-[:focus-visible]:outline has-[:focus-visible]:outline-crimson"
              >
                <input
                  type="radio"
                  name={`variant-${product.slug}`}
                  value={v.id}
                  checked={v.id === variantId}
                  onChange={() => setVariantId(v.id)}
                  className="sr-only"
                />
                {v.volume ?? t.product.sizeTba}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="flex flex-wrap items-stretch gap-3">
        <QuantitySelector value={qty} onChange={setQty} disabled={Boolean(blocker)} />
        <AddToCartButton product={product} variantId={variantId} quantity={qty} className="flex-1 min-w-48" />
      </div>
      {blocker && (
        <p id={`blocker-${product.slug}`} className="meta -mt-4">
          {t.product.blockerNote(t.product.blocker[blocker])}
        </p>
      )}
      <Link href={href("/shipping-and-returns")} className="link-quiet self-start text-sm text-soft hover:text-bone">
        {t.product.deliveryReturns}
      </Link>
    </div>
  );
}

export function StickyPurchaseBar({ product }: { product: Product }) {
  const variant = product.variants[0];
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-iron bg-void/95 px-5 py-3 backdrop-blur md:hidden">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="didone truncate text-sm">{product.name}</p>
          <p className="text-sm tabular-nums">
            <Price minor={variant.priceMinor} currency={product.currency} />
          </p>
        </div>
        <AddToCartButton product={product} variantId={variant.id} quantity={1} className="shrink-0 px-5" />
      </div>
    </div>
  );
}
