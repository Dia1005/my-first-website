"use client";

import Link from "next/link";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { Price } from "@/components/ui/Price";
import { BottleMark } from "@/components/product/BottleMark";
import { useCart, type ResolvedLine } from "./CartProvider";
import { useI18n } from "@/i18n/I18nProvider";

export function CartItem({ line, compact }: { line: ResolvedLine; compact?: boolean }) {
  const { setQuantity, remove } = useCart();
  const { product, variant } = line;
  const { t, href: localize } = useI18n();
  const href = localize(`/product/${product.slug}`);
  return (
    <li className="flex gap-5 border-b border-iron py-6">
      <Link href={href} className={`shrink-0 ${compact ? "w-20" : "w-24 sm:w-32"}`} tabIndex={-1} aria-hidden>
        <BottleMark product={product} className="aspect-[4/5] w-full" small />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col gap-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link href={href} className="didone text-[0.95rem] leading-snug hover:text-crimson">
              {product.name}
            </Link>
            {variant.volume && <p className="meta mt-1">{variant.volume}</p>}
          </div>
          <p className="text-sm tabular-nums">
            <Price minor={line.lineTotalMinor} currency={product.currency} />
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <QuantitySelector
            size="sm"
            label={t.quantity.of(product.name)}
            value={line.quantity}
            onChange={(q) => setQuantity(product.slug, variant.id, q)}
          />
          <button
            type="button"
            onClick={() => remove(product.slug, variant.id)}
            className="link-quiet min-h-11 text-sm text-ash hover:text-bone"
            aria-label={t.cart.removeLabel(product.name)}
          >
            {t.cart.remove}
          </button>
        </div>
      </div>
    </li>
  );
}
