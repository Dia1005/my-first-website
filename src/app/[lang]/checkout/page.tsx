import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { getShippingMethods } from "@/services/shipping";
import { payments } from "@/services/payment";
import { supabaseConfigured } from "@/services/supabase";
import { getT } from "@/i18n/server";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t.checkout.title, robots: { index: false } };
}

export default async function CheckoutPage({ searchParams }: PageProps<"/[lang]/checkout">) {
  const { cancelled } = await searchParams;
  const { t } = await getT();
  let shippingMethods: Awaited<ReturnType<typeof getShippingMethods>> = [];
  try {
    shippingMethods = await getShippingMethods();
  } catch (err) {
    console.error("shipping methods unavailable", err);
  }
  const paymentReady = payments.configured && supabaseConfigured();
  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-28 pt-36 sm:px-8 md:pt-44">
      <h1 className="statement-sm">{t.checkout.title}</h1>
      <CheckoutForm shippingMethods={shippingMethods} paymentReady={paymentReady} cancelled={cancelled === "1"} />
    </div>
  );
}
