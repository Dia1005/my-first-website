import type { Product } from "@/types/product";
import { ProductDetails } from "@/components/product/ProductDetails";
import { PurchasePanel } from "@/components/product/PurchasePanel";
import { BottleMark } from "@/components/product/BottleMark";

export function ProductDetailsSection({ product }: { product: Product }) {
  return (
    <section aria-labelledby="details-title" className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12">
      <div className="grid gap-10 md:grid-cols-12">
        <h2 id="details-title" className="statement-sm md:col-span-4">
          The details
        </h2>
        <div className="md:col-span-8">
          <ProductDetails product={product} />
        </div>
      </div>
    </section>
  );
}

export function PurchaseSection({ product }: { product: Product }) {
  return (
    <section id="purchase" aria-label="Buy ANATOMIE Rouge № 666" className="border-y border-iron bg-deep">
      <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-12 md:py-28 lg:px-12">
        <BottleMark product={product} className="aspect-[4/5] w-full md:col-span-5" sizes="(min-width: 768px) 40vw, 100vw" />
        <div className="md:col-span-6 md:col-start-7">
          <PurchasePanel product={product} />
        </div>
      </div>
    </section>
  );
}
