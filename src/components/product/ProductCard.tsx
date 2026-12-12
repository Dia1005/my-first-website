import Link from "next/link";
import type { Product } from "@/types/product";
import { displayPrice } from "@/lib/catalog";
import { BottleMark } from "./BottleMark";
import { Price } from "@/components/ui/Price";
import { getT } from "@/i18n/server";
import { localePath, pick } from "@/i18n";

export async function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const { lang, t } = await getT();
  const href = localePath(lang, `/product/${product.slug}`);
  return (
    <article className="group relative">
      <div className="overflow-hidden">
        <BottleMark
          product={product}
          priority={priority}
          className="aspect-[4/5] w-full transition-transform duration-[1.4s] ease-[var(--ease-settle)] group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-6 flex items-start justify-between gap-6">
        <div>
          <h2 className="didone text-2xl">
            <Link href={href} className="after:absolute after:inset-0">
              {product.name}
            </Link>
          </h2>
          <p className="mt-2 text-soft">{pick(product.tagline, lang)}</p>
        </div>
        <p className="shrink-0 tabular-nums">
          <Price minor={displayPrice(product)} currency={product.currency} />
        </p>
      </div>
      <span className="link-quiet mt-6 inline-block text-xs font-semibold uppercase tracking-[0.2em] group-hover:bg-[length:100%_1px]">
        {t.product.viewFragrance}
      </span>
    </article>
  );
}
