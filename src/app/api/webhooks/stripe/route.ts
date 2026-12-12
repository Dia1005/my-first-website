import { NextResponse } from "next/server";
import { payments } from "@/services/payment";
import { markOrderFailed, markOrderPaid } from "@/services/orders";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const raw = await req.text();
  const event = payments.verifyWebhook(raw, req.headers.get("stripe-signature"));
  if (!event) return NextResponse.json({ error: "Invalid signature" }, { status: 400 });

  const session = event.data.object as {
    id?: string;
    payment_status?: string;
    amount_total?: number | null;
    metadata?: { order_id?: string };
  };
  const orderId = session.metadata?.order_id;

  try {
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded":
        if (orderId && session.id && session.payment_status === "paid") {
          // Idempotent: duplicate deliveries do not create or re-process orders.
          await markOrderPaid(orderId, session.id, session.amount_total ?? null);
        }
        break;
      case "checkout.session.async_payment_failed":
      case "checkout.session.expired":
        if (orderId) await markOrderFailed(orderId);
        break;
    }
  } catch (err) {
    console.error("webhook processing failed", err);
    // 500 makes Stripe retry later.
    return NextResponse.json({ error: "Processing failed" }, { status: 500 });
  }
  return NextResponse.json({ received: true });
}
