import { z } from "zod";
import { cartLineSchema, MAX_QTY } from "@/lib/validation";
import type { CartLine } from "@/types/cart";

/**
 * Cart persisted in localStorage: product references and quantities only.
 * No prices (the server recomputes them) and nothing sensitive.
 */
const KEY = "anatomie.cart.v1";
const EMPTY: CartLine[] = [];

let lines: CartLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function read() {
  try {
    const parsed = z.array(cartLineSchema).safeParse(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
    lines = parsed.success ? parsed.data : EMPTY;
  } catch {
    lines = EMPTY;
  }
  loaded = true;
}

function commit(next: CartLine[]) {
  lines = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full or disabled: cart still works for this page view */
  }
  listeners.forEach((l) => l());
}

const same = (a: CartLine, slug: string, variantId: string) => a.productSlug === slug && a.variantId === variantId;

export const cartStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) {
        read();
        listeners.forEach((l) => l());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(listener);
      window.removeEventListener("storage", onStorage);
    };
  },
  getSnapshot(): CartLine[] {
    if (!loaded) read();
    return lines;
  },
  getServerSnapshot(): CartLine[] {
    return EMPTY;
  },
  add(productSlug: string, variantId: string, quantity: number) {
    const existing = lines.find((l) => same(l, productSlug, variantId));
    commit(
      existing
        ? lines.map((l) => (l === existing ? { ...l, quantity: Math.min(MAX_QTY, l.quantity + quantity) } : l))
        : [...lines, { productSlug, variantId, quantity: Math.min(MAX_QTY, quantity) }],
    );
  },
  setQuantity(productSlug: string, variantId: string, quantity: number) {
    commit(lines.map((l) => (same(l, productSlug, variantId) ? { ...l, quantity: Math.max(1, Math.min(MAX_QTY, quantity)) } : l)));
  },
  remove(productSlug: string, variantId: string) {
    commit(lines.filter((l) => !same(l, productSlug, variantId)));
  },
  clear() {
    commit(EMPTY);
  },
};
