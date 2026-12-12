"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useCart } from "./CartProvider";
import { CartItem } from "./CartItem";
import { CartSummary } from "./CartSummary";
import { useSheet } from "@/hooks/useSheet";
import { useI18n } from "@/i18n/I18nProvider";

export function CartDrawer() {
  const { drawerOpen, closeDrawer, lines, count } = useCart();
  const { ref, state } = useSheet(drawerOpen, closeDrawer, 550);
  const { t, href } = useI18n();
  return (
    <dialog ref={ref} data-state={state} className="sheet sheet-right" aria-labelledby="bag-title">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-iron px-6 py-5">
          <h2 id="bag-title" className="font-[family-name:var(--font-display)] text-2xl">
            {t.cart.title} <span className="text-ash">({count})</span>
          </h2>
          <button type="button" onClick={closeDrawer} className="grid size-11 place-items-center" aria-label={t.cart.close}>
            <X aria-hidden className="size-5" />
          </button>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-6 px-6">
            <p className="statement-sm">{t.cart.emptyTitle}</p>
            <p className="text-soft">{t.cart.emptyDrawer}</p>
            <Link href={href("/product/anatomie-rouge-666")} onClick={closeDrawer} className="btn btn-ghost">
              {t.common.discoverFragrance}
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              {lines.map((l) => (
                <CartItem key={`${l.productSlug}:${l.variantId}`} line={l} compact />
              ))}
            </ul>
            <div className="border-t border-iron px-6 py-6">
              <CartSummary onNavigate={closeDrawer} />
              <div className="mt-4 flex justify-between text-sm">
                <button type="button" onClick={closeDrawer} className="link-quiet min-h-11 text-soft">
                  {t.common.continueShopping}
                </button>
                <Link href={href("/cart")} onClick={closeDrawer} className="link-quiet min-h-11 pt-3 text-soft">
                  {t.cart.view}
                </Link>
              </div>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
