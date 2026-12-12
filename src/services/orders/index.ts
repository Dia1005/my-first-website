import "server-only";
import { randomBytes, randomUUID } from "node:crypto";
import { supabaseRequest } from "@/services/supabase";
import type { CheckoutFormValues } from "@/lib/validation";

export type OrderStatus = "pending_payment" | "paid" | "payment_failed" | "fulfilled" | "cancelled" | "refunded";

export type OrderLine = {
  productSlug: string;
  variantId: string;
  name: string;
  quantity: number;
  unitPriceMinor: number;
};

export type Order = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  currency: string;
  subtotalMinor: number;
  shippingMinor: number;
  totalMinor: number;
  shippingLabel: string;
  lines: OrderLine[];
};

type OrderRow = {
  id: string;
  order_number: string;
  status: OrderStatus;
  currency: string;
  subtotal_minor: number;
  shipping_minor: number;
  total_minor: number;
  shipping_label: string;
  lines: OrderLine[];
};

const toOrder = (r: OrderRow): Order => ({
  id: r.id,
  orderNumber: r.order_number,
  status: r.status,
  currency: r.currency,
  subtotalMinor: r.subtotal_minor,
  shippingMinor: r.shipping_minor,
  totalMinor: r.total_minor,
  shippingLabel: r.shipping_label,
  lines: r.lines,
});

export function newOrderNumber(): string {
  return `AR-${new Date().getUTCFullYear()}-${randomBytes(4).toString("hex").toUpperCase()}`;
}

export async function createPendingOrder(input: {
  form: CheckoutFormValues;
  currency: string;
  lines: OrderLine[];
  subtotalMinor: number;
  shippingMinor: number;
  totalMinor: number;
  shippingMethodId: string;
  shippingLabel: string;
}): Promise<Order> {
  const { form } = input;
  const rows = await supabaseRequest<OrderRow[]>("orders", {
    method: "POST",
    prefer: "return=representation",
    body: JSON.stringify({
      id: randomUUID(),
      order_number: newOrderNumber(),
      status: "pending_payment",
      currency: input.currency,
      subtotal_minor: input.subtotalMinor,
      shipping_minor: input.shippingMinor,
      total_minor: input.totalMinor,
      shipping_method_id: input.shippingMethodId,
      shipping_label: input.shippingLabel,
      lines: input.lines,
      customer: {
        first_name: form.firstName,
        last_name: form.lastName,
        email: form.email,
        phone: form.phone,
      },
      delivery_address: {
        country: form.country,
        city: form.city,
        postal_code: form.postalCode,
        street: form.street,
        house_number: form.houseNumber,
        instructions: form.instructions || null,
      },
    }),
  });
  return toOrder(rows[0]);
}

export async function attachPaymentSession(orderId: string, sessionId: string): Promise<void> {
  await supabaseRequest(`orders?id=eq.${encodeURIComponent(orderId)}`, {
    method: "PATCH",
    body: JSON.stringify({ payment_session_id: sessionId }),
  });
}

/**
 * Idempotent: only transitions pending orders, so duplicate webhook deliveries
 * never double-process. Returns true if this call performed the transition.
 */
export async function markOrderPaid(orderId: string, sessionId: string, amountTotalMinor: number | null): Promise<boolean> {
  const rows = await supabaseRequest<OrderRow[]>(
    `orders?id=eq.${encodeURIComponent(orderId)}&status=eq.pending_payment&payment_session_id=eq.${encodeURIComponent(sessionId)}`,
    {
      method: "PATCH",
      prefer: "return=representation",
      body: JSON.stringify({ status: "paid", paid_at: new Date().toISOString(), amount_paid_minor: amountTotalMinor }),
    },
  );
  return rows.length > 0;
}

export async function markOrderFailed(orderId: string): Promise<void> {
  await supabaseRequest(`orders?id=eq.${encodeURIComponent(orderId)}&status=eq.pending_payment`, {
    method: "PATCH",
    body: JSON.stringify({ status: "payment_failed" }),
  });
}

export async function getOrder(orderId: string): Promise<Order | null> {
  const rows = await supabaseRequest<OrderRow[]>(
    `orders?id=eq.${encodeURIComponent(orderId)}&select=id,order_number,status,currency,subtotal_minor,shipping_minor,total_minor,shipping_label,lines`,
  );
  return rows[0] ? toOrder(rows[0]) : null;
}
