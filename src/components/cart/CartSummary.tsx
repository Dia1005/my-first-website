"use client";

import Link from "next/link";
import { Price } from "@/components/ui/Price";
import { useCart } from "./CartProvider";
import { useI18n } from "@/i18n/I18nProvider";

export function CartSummary({ onNavigate }: { onNavigate?: () => void }) {
  const { subtotalMinor, currency, lines } = useCart();
  const blocked = subtotalMinor === null;
  const { t, href } = useI18n();
  return (
    <div className="space-y-5">
      <dl className="flex items-baseline justify-between">
        <dt className="text-sm text-soft">{t.cart.subtotal}</dt>
        <dd className="text-lg tabular-nums">
          <Price minor={subtotalMinor} currency={currency} />
        </dd>
      </dl>
      <p className="meta">{t.cart.deliveryNote}</p>
      {blocked ? (
        <>
          <span className="btn btn-primary w-full" aria-disabled="true">
            {t.cart.checkout}
          </span>
          <p className="meta">{t.cart.checkoutBlocked}</p>
        </>
      ) : (
        <Link href={href("/checkout")} onClick={onNavigate} className="btn btn-primary w-full" aria-disabled={!lines.length}>
          {t.cart.checkout}
        </Link>
      )}
    </div>
  );
}
