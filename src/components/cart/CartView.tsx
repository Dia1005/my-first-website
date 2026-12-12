"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";
import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";

export function CartView() {
  const { lines } = useCart();
  if (!lines.length) {
    return (
      <div className="mt-16 max-w-md">
        <p className="prose-serif">Your bag is empty.</p>
        <Link href="/product/anatomie-rouge-666" className="btn btn-ghost mt-10">
          Discover the fragrance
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
        <Link href="/collection" className="link-quiet mt-6 inline-block text-sm text-soft">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
