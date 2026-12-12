"use client";

import { useCart } from "./CartProvider";

export function CartIcon() {
  const { count, openDrawer } = useCart();
  return (
    <button
      type="button"
      onClick={openDrawer}
      className="group inline-flex min-h-11 items-center gap-2 text-sm"
      aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`}
    >
      <span className="link-quiet">Bag</span>
      <span
        key={count}
        className={`grid size-6 place-items-center rounded-full text-[0.7rem] tabular-nums transition-colors ${
          count ? "bg-crimson text-bone animate-[fade_0.5s_ease]" : "border border-iron text-ash"
        }`}
      >
        {count}
      </span>
    </button>
  );
}
