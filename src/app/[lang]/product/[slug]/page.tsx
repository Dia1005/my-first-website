import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, getProducts, displayPrice } from "@/lib/catalog";
import { ProductGallery } from "@/components/product/ProductGallery";
import { PurchasePanel, StickyPurchaseBar } from "@/components/product/PurchasePanel";
import { FragranceNotes } from "@/components/product/FragranceNotes";
import { ProductDetails } from "@/components/product/ProductDetails";
import { ProductCard } from "@/components/product/ProductCard";
import { site } from "@/data/site";
import { getT } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";
import { localePath, pick } from "@/i18n";

type Props = PageProps<"/[lang]/product/[slug]">;

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  const { lang } = await getT();
  const tagline = pick(product.tagline, lang);
  return pageMetadata(lang, `/product/${product.slug}`, {
    title: product.name,
    description: product.description ? pick(product.description, lang) : `${product.name}. ${tagline}`,
    openGraph: { title: product.name },
  });
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const { lang, t } = await getT();
  const related = getProducts().filter((p) => p.slug !== product.slug);
  const price = displayPrice(product);

  // Structured data only carries verified facts: no price, rating or stock until real.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    brand: { "@type": "Brand", name: "ANATOMIE" },
    url: `${site.url}${localePath(lang, `/product/${product.slug}`)}`,
    inLanguage: lang,
    ...(product.description ? { description: pick(product.description, lang) } : {}),
    ...(product.images.length ? { image: product.images.map((i) => `${site.url}${i.src}`) } : {}),
    ...(price !== null && product.currency && product.variants[0].availability !== "unknown"
      ? {
          offers: {
            "@type": "Offer",
            price: (price / 100).toFixed(2),
            priceCurrency: product.currency,
            availability:
              product.variants[0].availability === "in_stock" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          },
        }
      : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div className="mx-auto max-w-[1600px] px-5 pb-28 pt-28 sm:px-8 md:pt-36 lg:px-12">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <ProductGallery product={product} />
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <div className="md:sticky md:top-28">
              <PurchasePanel product={product} headingLevel="h1" />
            </div>
          </div>
        </div>

        <section aria-labelledby="pdp-notes" className="mt-32">
          <h2 id="pdp-notes" className="statement-sm mb-14">
            {t.product.notesTitle}
          </h2>
          <FragranceNotes product={product} />
        </section>

        <section aria-labelledby="pdp-details" className="mt-32 grid gap-10 md:grid-cols-12">
          <h2 id="pdp-details" className="statement-sm md:col-span-4">
            {t.product.detailsTitle}
          </h2>
          <div className="md:col-span-8">
            <ProductDetails product={product} />
          </div>
        </section>

        {related.length > 0 && (
          <section aria-labelledby="pdp-related" className="mt-32">
            <h2 id="pdp-related" className="statement-sm mb-14">
              {t.product.related}
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
      <StickyPurchaseBar product={product} />
    </>
  );
}
