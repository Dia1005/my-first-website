import Link from "next/link";
import type { Product } from "@/types/product";
import { Incision } from "@/components/animation/Incision";
import { BottleMark } from "@/components/product/BottleMark";
import { Price } from "@/components/ui/Price";
import { Pending } from "@/components/ui/Pending";
import { displayPrice } from "@/lib/catalog";
import { LightSweep } from "./LightSweep";
import { getT } from "@/i18n/server";
import { localePath, pick } from "@/i18n";

export async function ProductReveal({ product }: { product: Product }) {
  const { lang, t } = await getT();
  const volume = product.variants.find((v) => v.volume)?.volume ?? null;
  return (
    <section
      id="fragrance"
      aria-labelledby="reveal-title"
      className="relative overflow-hidden bg-[radial-gradient(ellipse_70%_60%_at_30%_50%,rgb(65_10_18/0.7),transparent_70%)] py-24 md:py-36"
    >
      <div className="mx-auto grid max-w-[1600px] items-center gap-14 px-5 sm:px-8 md:grid-cols-12 lg:px-12">
        <div className="relative md:col-span-6 md:col-start-1">
          <Incision className="aspect-[4/5] w-full">
            <BottleMark product={product} className="h-full w-full" sizes="(min-width: 768px) 50vw, 100vw" />
          </Incision>
          <LightSweep />
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <h2 id="reveal-title" className="didone text-[clamp(2.4rem,5vw,4.75rem)] leading-[1]">
            ANATOMIE
            <span className="mt-2 block font-[family-name:var(--font-display)] text-[0.55em] italic text-soft">Rouge #666</span>
          </h2>
          <dl className="mt-12 grid grid-cols-2 border-y border-iron">
            <div className="py-5">
              <dt className="meta">{t.home.volume}</dt>
              <dd className="mt-1">{volume ?? <Pending field="volume" />}</dd>
            </div>
            <div className="border-l border-iron py-5 pl-6">
              <dt className="meta">{t.home.price}</dt>
              <dd className="mt-1 tabular-nums">
                <Price minor={displayPrice(product)} currency={product.currency} />
              </dd>
            </div>
          </dl>
          <p className="prose-serif mt-10">
            {product.description ? pick(product.description, lang) : <Pending field="description">{t.common.descriptionTba}</Pending>}
          </p>
          <Link href={localePath(lang, `/product/${product.slug}`)} className="btn btn-primary mt-12">
            {t.home.discoverProduct(product.name)}
          </Link>
        </div>
      </div>
    </section>
  );
}
