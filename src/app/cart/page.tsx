import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = { title: "Bag", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[1200px] px-5 pb-28 pt-36 sm:px-8 md:pt-44">
      <h1 className="statement-sm">Your bag</h1>
      <CartView />
    </div>
  );
}
