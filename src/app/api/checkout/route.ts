import { NextResponse } from "next/server";
import { checkoutRequestSchema } from "@/lib/validation";
import { getProduct, getVariant, isPurchasable } from "@/lib/catalog";
import { sumMinor } from "@/lib/money";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { payments } from "@/services/payment";
import { getShippingMethod } from "@/services/shipping";
import { attachPaymentSession, createPendingOrder, type OrderLine } from "@/services/orders";
import { supabaseConfigured } from "@/services/supabase";
import { site } from "@/data/site";
import { defaultLocale, localePath } from "@/i18n/config";

export const runtime = "nodejs";

/** `code` lets the browser show the message in the visitor's language. */
const fail = (status: number, code: string, message: string) => NextResponse.json({ code, error: message }, { status });

export async function POST(req: Request) {
  if (!rateLimit(`checkout:${clientIp(req.headers)}`, 10, 60_000)) {
    return fail(429, "rate_limited", "Too many attempts. Wait a minute and try again.");
  }

  if (!payments.configured || !supabaseConfigured()) {
    return fail(503, "unavailable", "Online payment isn't available yet. Nothing has been charged.");
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail(400, "invalid", "The request couldn't be read.");
  }
  const parsed = checkoutRequestSchema.safeParse(body);
  if (!parsed.success) return fail(400, "invalid", "Some details are missing or invalid. Check the form and try again.");
  const { form, lines } = parsed.data;
  const locale = parsed.data.locale ?? defaultLocale;

  // Never trust client prices: rebuild every line from the catalogue.
  const orderLines: OrderLine[] = [];
  let currency: string | null = null;
  for (const line of lines) {
    const product = getProduct(line.productSlug);
    const variant = product && getVariant(product, line.variantId);
    if (!product || !variant || !isPurchasable(product, variant)) {
      return fail(409, "item_unavailable", "An item in your bag is no longer available. Review your bag and try again.");
    }
    if (currency && currency !== product.currency) return fail(409, "currency_mix", "Items with different currencies can't be combined.");
    currency = product.currency!;
    orderLines.push({
      productSlug: product.slug,
      variantId: variant.id,
      name: variant.volume ? `${product.name} — ${variant.volume}` : product.name,
      quantity: line.quantity,
      unitPriceMinor: variant.priceMinor!,
    });
  }

  const shipping = await getShippingMethod(form.shippingMethodId, form.country);
  if (!shipping || shipping.currency !== currency) {
    return fail(409, "shipping_unavailable", "That delivery method isn't available for this address. Choose another.");
  }

  const subtotalMinor = sumMinor(orderLines.map((l) => l.unitPriceMinor * l.quantity));
  const totalMinor = sumMinor([subtotalMinor, shipping.priceMinor]);

  try {
    const order = await createPendingOrder({
      form,
      currency: currency!,
      lines: orderLines,
      subtotalMinor,
      shippingMinor: shipping.priceMinor,
      totalMinor,
      shippingMethodId: shipping.id,
      shippingLabel: shipping.label,
    });
    const session = await payments.createCheckoutSession({
      orderId: order.id,
      orderNumber: order.orderNumber,
      currency: currency!,
      email: form.email,
      items: orderLines.map((l) => ({ name: l.name, unitAmountMinor: l.unitPriceMinor, quantity: l.quantity })),
      shipping: { label: shipping.label, amountMinor: shipping.priceMinor },
      successUrl: `${site.url}${localePath(locale, "/order-confirmation")}?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${site.url}${localePath(locale, "/checkout")}?cancelled=1`,
      locale,
    });
    await attachPaymentSession(order.id, session.id);
    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("checkout failed", err);
    return fail(502, "failed", "Payment couldn't be started. Nothing has been charged. Try again in a moment.");
  }
}
