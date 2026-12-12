import type { Metadata } from "next";
import Link from "next/link";
import { payments } from "@/services/payment";
import { getOrder, type Order } from "@/services/orders";
import { formatMoney } from "@/lib/money";
import { ClearCart } from "@/components/cart/ClearCart";

export const metadata: Metadata = { title: "Order confirmation", robots: { index: false } };
export const dynamic = "force-dynamic";

/** Success is shown only after the payment provider itself confirms payment. */
export default async function OrderConfirmationPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  let order: Order | null = null;
  let state: "none" | "unpaid" | "paid" = "none";

  if (session_id && payments.configured) {
    const payment = await payments.retrievePayment(session_id);
    if (payment) {
      state = payment.paid ? "paid" : "unpaid";
      if (payment.paid && payment.orderId) {
        order = await getOrder(payment.orderId).catch(() => null);
      }
    }
  }

  return (
    <div className="mx-auto max-w-[900px] px-5 pb-28 pt-36 sm:px-8 md:pt-44">
      {state === "paid" ? (
        <>
          <ClearCart />
          <h1 className="statement-sm">Thank you.</h1>
          <p className="prose-serif mt-8">Your payment is confirmed and your order is being prepared.</p>
          {order && (
            <>
              <p className="mt-12 text-soft">
                Order number <span className="ml-2 text-bone tabular-nums">{order.orderNumber}</span>
              </p>
              <ul className="mt-8 divide-y divide-iron border-y border-iron">
                {order.lines.map((l) => (
                  <li key={`${l.productSlug}:${l.variantId}`} className="flex justify-between py-4 text-sm">
                    <span>
                      {l.name} <span className="text-ash">× {l.quantity}</span>
                    </span>
                    <span className="tabular-nums">{formatMoney(l.unitPriceMinor * l.quantity, order!.currency)}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-soft">Delivery: {order.shippingLabel}</dt>
                  <dd className="tabular-nums">{formatMoney(order.shippingMinor, order.currency)}</dd>
                </div>
                <div className="flex justify-between text-base">
                  <dt>Total paid</dt>
                  <dd className="tabular-nums">{formatMoney(order.totalMinor, order.currency)}</dd>
                </div>
              </dl>
            </>
          )}
          <p className="mt-12 text-soft">
            A confirmation is on its way to your email. You&rsquo;ll receive tracking details once your order ships.
          </p>
        </>
      ) : state === "unpaid" ? (
        <>
          <h1 className="statement-sm">Payment not confirmed</h1>
          <p className="prose-serif mt-8">
            We haven&rsquo;t received confirmation of this payment yet. Some payment methods take a few minutes.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={`/order-confirmation?session_id=${encodeURIComponent(session_id!)}`} className="btn btn-ghost">
              Check again
            </Link>
            <Link href="/checkout" className="btn btn-ghost">
              Back to checkout
            </Link>
          </div>
        </>
      ) : (
        <>
          <h1 className="statement-sm">No order to show</h1>
          <p className="prose-serif mt-8">This page shows an order after a completed payment. There isn&rsquo;t one here.</p>
          <Link href="/" className="btn btn-ghost mt-10">
            Return home
          </Link>
        </>
      )}
    </div>
  );
}
