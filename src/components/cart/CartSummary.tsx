"use client";

import Link from "next/link";
import { Price } from "@/components/ui/Price";
import { useCart } from "./CartProvider";

export function CartSummary({ onNavigate }: { onNavigate?: () => void }) {
  const { subtotalMinor, currency, lines } = useCart();
  const blocked = subtotalMinor === null;
  return (
    <div className="space-y-5">
      <dl className="flex items-baseline justify-between">
        <dt className="text-sm text-soft">Subtotal</dt>
        <dd className="text-lg tabular-nums">
          <Price minor={subtotalMinor} currency={currency} />
        </dd>
      </dl>
      <p className="meta">Delivery is calculated at checkout from your address.</p>
      {blocked ? (
        <>
          <span className="btn btn-primary w-full" aria-disabled="true">
            Checkout
          </span>
          <p className="meta">Checkout opens once prices are announced.</p>
        </>
      ) : (
        <Link href="/checkout" onClick={onNavigate} className="btn btn-primary w-full" aria-disabled={!lines.length}>
          Checkout
        </Link>
      )}
    </div>
  );
}
