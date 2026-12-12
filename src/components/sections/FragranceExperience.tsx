import Image from "next/image";
import type { Product } from "@/types/product";
import { FragranceNotes } from "@/components/product/FragranceNotes";
import { LineReveal } from "@/components/animation/LineReveal";
import { getT } from "@/i18n/server";

export async function FragranceExperience({ product }: { product: Product }) {
  const { t } = await getT();
  return (
    <section aria-labelledby="notes-title" className="relative isolate overflow-hidden py-28 md:py-40">
      <Image
        src="/images/textures/iris.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover object-left opacity-45"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#050505_0%,rgb(5_5_5/0.35)_35%,rgb(5_5_5/0.6)_70%,#050505_100%)]" />
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <div className="md:ml-[41.66%]">
          <LineReveal id="notes-title" lines={t.home.notesLines} className="statement-sm" />
          <p className="prose-serif mt-8">
            {t.home.notesIntro}
          </p>
        </div>
        <div className="mt-20">
          <FragranceNotes product={product} tone="overlay" />
        </div>
      </div>
    </section>
  );
}
