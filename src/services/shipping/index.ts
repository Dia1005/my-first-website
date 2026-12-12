import "server-only";
import { supabaseConfigured, supabaseRequest } from "@/services/supabase";

export type ShippingMethod = {
  id: string;
  label: string;
  priceMinor: number;
  currency: string;
  /** Verified estimate text, e.g. "2–4 business days". Null if not provided. */
  estimate: string | null;
  countries: string[];
};

/**
 * Shipping methods come from the `shipping_methods` table, maintained by the
 * business (or synced from the chosen carrier). Nothing is hardcoded: with no
 * provider configured this returns an empty list and checkout cannot proceed.
 */
export async function getShippingMethods(): Promise<ShippingMethod[]> {
  if (!supabaseConfigured()) return [];
  const rows = await supabaseRequest<
    { id: string; label: string; price_minor: number; currency: string; estimate: string | null; countries: string[] }[]
  >("shipping_methods?active=eq.true&select=id,label,price_minor,currency,estimate,countries&order=price_minor.asc");
  return rows.map((r) => ({
    id: r.id,
    label: r.label,
    priceMinor: r.price_minor,
    currency: r.currency,
    estimate: r.estimate,
    countries: r.countries,
  }));
}

export async function getShippingMethod(id: string, country: string): Promise<ShippingMethod | undefined> {
  const methods = await getShippingMethods();
  return methods.find((m) => m.id === id && m.countries.includes(country));
}
