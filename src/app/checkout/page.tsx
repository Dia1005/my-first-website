import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { getShippingMethods } from "@/services/shipping";
import { payments } from "@/services/payment";
import { supabaseConfigured } from "@/services/supabase";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ cancelled?: string }> }) {
  const { cancelled } = await searchParams;
  let shippingMethods: Awaited<ReturnType<typeof getShippingMethods>> = [];
  try {
    shippingMethods = await getShippingMethods();
  } catch (err) {
    console.error("shipping methods unavailable", err);
  }
  const paymentReady = payments.configured && supabaseConfigured();
  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-28 pt-36 sm:px-8 md:pt-44">
      <h1 className="statement-sm">Checkout</h1>
      <CheckoutForm shippingMethods={shippingMethods} paymentReady={paymentReady} cancelled={cancelled === "1"} />
    </div>
  );
}
