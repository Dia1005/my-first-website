import type { Metadata } from "next";
import Link from "next/link";
import { payments } from "@/services/payment";
import { getOrder, type Order } from "@/services/orders";
import { formatMoney } from "@/lib/money";
import { ClearCart } from "@/components/cart/ClearCart";
import { getT } from "@/i18n/server";
import { localePath } from "@/i18n";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t.confirmation.title, robots: { index: false } };
}

/** Success is shown only after the payment provider itself confirms payment. */
export default async function OrderConfirmationPage({ searchParams }: PageProps<"/[lang]/order-confirmation">) {
  const raw = (await searchParams).session_id;
  const session_id = typeof raw === "string" ? raw : undefined;
  const { lang, t } = await getT();
  const c = t.confirmation;
  const money = (minor: number, currency: string) => formatMoney(minor, currency, lang);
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
          <h1 className="statement-sm">{c.paidTitle}</h1>
          <p className="prose-serif mt-8">{c.paidBody}</p>
          {order && (
            <>
              <p className="mt-12 text-soft">
                {c.orderNumber} <span className="ml-2 text-bone tabular-nums">{order.orderNumber}</span>
              </p>
              <ul className="mt-8 divide-y divide-iron border-y border-iron">
                {order.lines.map((l) => (
                  <li key={`${l.productSlug}:${l.variantId}`} className="flex justify-between py-4 text-sm">
                    <span>
                      {l.name} <span className="text-ash">× {l.quantity}</span>
                    </span>
                    <span className="tabular-nums">{money(l.unitPriceMinor * l.quantity, order!.currency)}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-soft">{c.delivery(order.shippingLabel)}</dt>
                  <dd className="tabular-nums">{money(order.shippingMinor, order.currency)}</dd>
                </div>
                <div className="flex justify-between text-base">
                  <dt>{c.totalPaid}</dt>
                  <dd className="tabular-nums">{money(order.totalMinor, order.currency)}</dd>
                </div>
              </dl>
            </>
          )}
          <p className="mt-12 text-soft">
            {c.emailNote}
          </p>
        </>
      ) : state === "unpaid" ? (
        <>
          <h1 className="statement-sm">{c.unpaidTitle}</h1>
          <p className="prose-serif mt-8">
            {c.unpaidBody}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={`${localePath(lang, "/order-confirmation")}?session_id=${encodeURIComponent(session_id!)}`} className="btn btn-ghost">
              {c.checkAgain}
            </Link>
            <Link href={localePath(lang, "/checkout")} className="btn btn-ghost">
              {c.backToCheckout}
            </Link>
          </div>
        </>
      ) : (
        <>
          <h1 className="statement-sm">{c.noneTitle}</h1>
          <p className="prose-serif mt-8">{c.noneBody}</p>
          <Link href={localePath(lang, "/")} className="btn btn-ghost mt-10">
            {t.common.returnHome}
          </Link>
        </>
      )}
    </div>
  );
}
