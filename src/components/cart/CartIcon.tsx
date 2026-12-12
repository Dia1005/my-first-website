"use client";

import { useCart } from "./CartProvider";
import { useI18n } from "@/i18n/I18nProvider";

export function CartIcon() {
  const { count, openDrawer } = useCart();
  const { t } = useI18n();
  return (
    <button
      type="button"
      onClick={openDrawer}
      aria-haspopup="dialog"
      className="group inline-flex min-h-11 items-center gap-2 text-sm"
    >
      <span className="link-quiet">{t.nav.bag}</span>
      <span
        key={count}
        className={`grid size-6 place-items-center rounded-full text-[0.7rem] tabular-nums transition-colors ${
          count ? "bg-crimson text-bone animate-[fade_0.5s_ease]" : "border border-iron text-ash"
        }`}
      >
        {count}
      </span>
      <span className="sr-only">{t.cart.itemsWord(count)}</span>
    </button>
  );
}
