import type { Product } from "@/types/product";
import { Pending } from "@/components/ui/Pending";

export function ProductDetails({ product }: { product: Product }) {
  const volumes = product.variants.map((v) => v.volume).filter(Boolean) as string[];
  const rows: { label: string; value: React.ReactNode; field: string }[] = [
    { label: "Bottle size", value: volumes.length ? volumes.join(", ") : null, field: "volume" },
    { label: "Concentration", value: product.concentration, field: "concentration" },
    { label: "Composition", value: product.ingredients, field: "ingredients" },
    { label: "How to wear it", value: product.usage, field: "usage" },
    { label: "Packaging", value: product.packaging, field: "packaging" },
    {
      label: "Available sizes",
      value: product.variants.length > 1 && volumes.length ? `${volumes.length} sizes` : null,
      field: "variants",
    },
  ];
  return (
    <dl className="divide-y divide-iron border-y border-iron">
      {rows.map((r) => (
        <div key={r.label} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
          <dt className="text-sm text-ash">{r.label}</dt>
          <dd className="text-soft">{r.value ?? <Pending field={r.field} />}</dd>
        </div>
      ))}
    </dl>
  );
}
