import type { Product } from "@/types/product";
import { Pending } from "@/components/ui/Pending";
import { getT } from "@/i18n/server";
import { pick, type Localized } from "@/i18n";

export async function ProductDetails({ product }: { product: Product }) {
  const { lang, t } = await getT();
  const d = t.product.details;
  const text = (v: Localized | null) => (v ? pick(v, lang) : null);
  const volumes = product.variants.map((v) => v.volume).filter(Boolean) as string[];
  const rows: { label: string; value: React.ReactNode; field: string }[] = [
    { label: d.bottleSize, value: volumes.length ? volumes.join(", ") : null, field: "volume" },
    { label: d.concentration, value: text(product.concentration), field: "concentration" },
    { label: d.composition, value: text(product.ingredients), field: "ingredients" },
    { label: d.usage, value: text(product.usage), field: "usage" },
    { label: d.packaging, value: text(product.packaging), field: "packaging" },
    {
      label: d.sizes,
      value: product.variants.length > 1 && volumes.length ? d.sizeCount(volumes.length) : null,
      field: "variants",
    },
  ];
  return (
    <dl className="divide-y divide-iron border-y border-iron">
      {rows.map((r) => (
        <div key={r.field} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
          <dt className="text-sm text-ash">{r.label}</dt>
          <dd className="text-soft">{r.value ?? <Pending field={r.field} />}</dd>
        </div>
      ))}
    </dl>
  );
}
