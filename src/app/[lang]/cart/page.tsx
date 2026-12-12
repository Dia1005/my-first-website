import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t.nav.bag, robots: { index: false } };
}

export default async function CartPage() {
  const { t } = await getT();
  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-28 pt-36 sm:px-8 md:pt-44">
      <h1 className="statement-sm">{t.cart.title}</h1>
      <CartView />
    </div>
  );
}
