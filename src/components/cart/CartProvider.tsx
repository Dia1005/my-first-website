"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { cartStore } from "@/lib/cart-store";
import { getProduct, getVariant } from "@/lib/catalog";
import { sumMinor } from "@/lib/money";
import type { Product, ProductVariant } from "@/types/product";
import type { CartLine } from "@/types/cart";
import { useI18n } from "@/i18n/I18nProvider";

export type ResolvedLine = CartLine & { product: Product; variant: ProductVariant; lineTotalMinor: number | null };

type CartContextValue = {
  lines: ResolvedLine[];
  count: number;
  /** Null when any line lacks a verified price or currencies differ. */
  subtotalMinor: number | null;
  currency: string | null;
  add: (slug: string, variantId: string, qty: number) => void;
  setQuantity: (slug: string, variantId: string, qty: number) => void;
  remove: (slug: string, variantId: string) => void;
  clear: () => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const { t } = useI18n();

  const lines = useMemo<ResolvedLine[]>(
    () =>
      raw.flatMap((l) => {
        const product = getProduct(l.productSlug);
        const variant = product && getVariant(product, l.variantId);
        if (!product || !variant) return [];
        return [{ ...l, product, variant, lineTotalMinor: variant.priceMinor === null ? null : variant.priceMinor * l.quantity }];
      }),
    [raw],
  );

  const currencies = new Set(lines.map((l) => l.product.currency));
  const currency = currencies.size === 1 ? [...currencies][0] : null;
  const subtotalMinor =
    lines.length && currency && lines.every((l) => l.lineTotalMinor !== null)
      ? sumMinor(lines.map((l) => l.lineTotalMinor!))
      : lines.length
        ? null
        : 0;

  const add = useCallback((slug: string, variantId: string, qty: number) => {
    cartStore.add(slug, variantId, qty);
    setAnnouncement(t.cart.added(getProduct(slug)?.name ?? "ANATOMIE"));
    setDrawerOpen(true);
  }, [t]);

  const remove = useCallback((slug: string, variantId: string) => {
    cartStore.remove(slug, variantId);
    setAnnouncement(t.cart.removed(getProduct(slug)?.name ?? "ANATOMIE"));
  }, [t]);

  const value: CartContextValue = {
    lines,
    count: lines.reduce((n, l) => n + l.quantity, 0),
    subtotalMinor,
    currency,
    add,
    setQuantity: cartStore.setQuantity,
    remove,
    clear: cartStore.clear,
    drawerOpen,
    openDrawer: () => setDrawerOpen(true),
    closeDrawer: () => setDrawerOpen(false),
  };

  return (
    <CartContext.Provider value={value}>
      {children}
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
