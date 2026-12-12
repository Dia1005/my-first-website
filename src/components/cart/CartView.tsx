"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";
import { useI18n } from "@/i18n/I18nProvider";

export function CartView() {
  const { lines } = useCart();
  const { t, href } = useI18n();
  if (!lines.length) {
    return (
      <div className="mt-16 max-w-md">
        <p className="prose-serif">{t.cart.empty}</p>
        <Link href={href("/product/anatomie-rouge-666")} className="btn btn-ghost mt-10">
          {t.common.discoverFragrance}
        </Link>
      </div>
    );
  }
  return (
    <div className="mt-14 grid gap-14 md:grid-cols-12">
      <ul className="border-t border-iron md:col-span-7">
        {lines.map((l) => (
          <CartItem key={`${l.productSlug}:${l.variantId}`} line={l} />
        ))}
      </ul>
      <div className="md:col-span-4 md:col-start-9">
        <CartSummary />
        <Link href={href("/collection")} className="link-quiet mt-6 inline-block text-sm text-soft">
          {t.common.continueShopping}
        </Link>
      </div>
    </div>
  );
}
