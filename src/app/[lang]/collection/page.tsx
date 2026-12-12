import type { Metadata } from "next";
import { getProducts } from "@/lib/catalog";
import { ProductCard } from "@/components/product/ProductCard";
import { getT } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  return pageMetadata(lang, "/collection", { title: t.nav.collection, description: t.meta.collectionDescription });
}

export default async function CollectionPage() {
  const { t } = await getT();
  const products = getProducts();
  const single = products.length === 1;
  return (
    <div className="mx-auto max-w-[1600px] px-5 pb-28 pt-36 sm:px-8 md:pt-48 lg:px-12">
      <div className="grid gap-10 md:grid-cols-12">
        <h1 className="statement md:col-span-7">{t.collection.title}</h1>
        <p className="prose-serif md:col-span-4 md:col-start-9 md:self-end">{single ? t.collection.single : t.collection.many}</p>
      </div>
      <div className={`mt-24 grid gap-x-8 gap-y-20 ${single ? "md:grid-cols-12" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
        {products.map((p, i) => (
          <div key={p.id} className={single ? "md:col-span-6 md:col-start-4" : ""}>
            <ProductCard product={p} priority={i === 0} />
          </div>
        ))}
      </div>
    </div>
  );
}
