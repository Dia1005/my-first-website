import type { Product } from "@/types/product";
import { Pending } from "@/components/ui/Pending";

/**
 * Opening → heart → base is a true temporal sequence, so it is numbered.
 * Renders pending states until verified notes are supplied in data/products.ts.
 */
export function FragranceNotes({ product, tone = "default" }: { product: Product; tone?: "default" | "overlay" }) {
  const stages = [
    { n: "I", title: "Opening", time: "The first minutes", notes: product.topNotes },
    { n: "II", title: "Heart", time: "As it settles", notes: product.heartNotes },
    { n: "III", title: "Base", time: "What stays", notes: product.baseNotes },
  ];
  return (
    <div>
      <p className="meta mb-10">
        Olfactory family{" "}
        <span className="ml-2 text-base text-bone">
          {product.fragranceFamily ?? <Pending field="fragrance-family" />}
        </span>
      </p>
      <ol className={`grid gap-px ${tone === "overlay" ? "bg-bone/10" : "bg-iron"} sm:grid-cols-3`}>
        {stages.map((s) => (
          <li key={s.title} className={`${tone === "overlay" ? "bg-void/75 backdrop-blur-sm" : "bg-void"} p-6 sm:p-8`}>
            <p className="didone text-2xl text-crimson">{s.n}</p>
            <h3 className="mt-6 font-[family-name:var(--font-display)] text-3xl">{s.title}</h3>
            <p className="meta mt-1">{s.time}</p>
            <div className="mt-8 min-h-12">
              {s.notes.length ? (
                <ul className="space-y-1 font-[family-name:var(--font-display)] text-xl text-soft">
                  {s.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              ) : (
                <Pending field={`${s.title.toLowerCase()}-notes`}>Notes to be announced</Pending>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
