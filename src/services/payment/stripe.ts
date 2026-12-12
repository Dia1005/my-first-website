import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import type { CreateSessionInput, PaymentProvider, VerifiedPayment } from "./index";
import { ServiceNotConfiguredError } from "@/services/supabase";

const API = "https://api.stripe.com/v1";
const TOLERANCE_SECONDS = 300;

function key(): string {
  const k = process.env.STRIPE_SECRET_KEY;
  if (!k) throw new ServiceNotConfiguredError("Stripe");
  return k;
}

async function stripeFetch<T>(path: string, init: { method?: string; body?: URLSearchParams; idempotencyKey?: string } = {}): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    method: init.method ?? "GET",
    headers: {
      Authorization: `Bearer ${key()}`,
      "Content-Type": "application/x-www-form-urlencoded",
      ...(init.idempotencyKey ? { "Idempotency-Key": init.idempotencyKey } : {}),
    },
    body: init.body,
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Stripe ${res.status}: ${await res.text()}`);
  return (await res.json()) as T;
}

export const stripe: PaymentProvider = {
  get configured() {
    return Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_WEBHOOK_SECRET);
  },

  async createCheckoutSession(input: CreateSessionInput) {
    const p = new URLSearchParams();
    p.set("mode", "payment");
    p.set("customer_email", input.email);
    p.set("client_reference_id", input.orderId);
    p.set("metadata[order_id]", input.orderId);
    p.set("metadata[order_number]", input.orderNumber);
    p.set("payment_intent_data[metadata][order_id]", input.orderId);
    p.set("success_url", input.successUrl);
    p.set("cancel_url", input.cancelUrl);
    if (input.locale) p.set("locale", input.locale);
    input.items.forEach((item, i) => {
      p.set(`line_items[${i}][quantity]`, String(item.quantity));
      p.set(`line_items[${i}][price_data][currency]`, input.currency.toLowerCase());
      p.set(`line_items[${i}][price_data][unit_amount]`, String(item.unitAmountMinor));
      p.set(`line_items[${i}][price_data][product_data][name]`, item.name);
    });
    p.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
    p.set("shipping_options[0][shipping_rate_data][display_name]", input.shipping.label);
    p.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", String(input.shipping.amountMinor));
    p.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", input.currency.toLowerCase());
    const session = await stripeFetch<{ id: string; url: string }>("/checkout/sessions", {
      method: "POST",
      body: p,
      idempotencyKey: `checkout-${input.orderId}`,
    });
    return { id: session.id, url: session.url };
  },

  async retrievePayment(sessionId: string): Promise<VerifiedPayment | null> {
    if (!/^cs_[A-Za-z0-9_]+$/.test(sessionId)) return null;
    try {
      const s = await stripeFetch<{
        id: string;
        payment_status: string;
        metadata: Record<string, string> | null;
        amount_total: number | null;
        currency: string | null;
      }>(`/checkout/sessions/${encodeURIComponent(sessionId)}`);
      return {
        sessionId: s.id,
        paid: s.payment_status === "paid",
        orderId: s.metadata?.order_id ?? null,
        amountTotalMinor: s.amount_total,
        currency: s.currency,
      };
    } catch {
      return null;
    }
  },

  verifyWebhook(rawBody, signatureHeader) {
    const secret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!secret || !signatureHeader) return null;
    const parts = Object.fromEntries(
      signatureHeader.split(",").map((kv) => kv.split("=", 2) as [string, string]),
    );
    const timestamp = Number(parts.t);
    const signatures = signatureHeader
      .split(",")
      .filter((kv) => kv.startsWith("v1="))
      .map((kv) => kv.slice(3));
    if (!timestamp || signatures.length === 0) return null;
    if (Math.abs(Date.now() / 1000 - timestamp) > TOLERANCE_SECONDS) return null;
    const expected = createHmac("sha256", secret).update(`${timestamp}.${rawBody}`).digest();
    const valid = signatures.some((sig) => {
      const buf = Buffer.from(sig, "hex");
      return buf.length === expected.length && timingSafeEqual(buf, expected);
    });
    if (!valid) return null;
    return JSON.parse(rawBody);
  },
};
