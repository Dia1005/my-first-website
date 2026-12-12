import Image from "next/image";
import { Incision } from "@/components/animation/Incision";
import { LineReveal } from "@/components/animation/LineReveal";
import { getT } from "@/i18n/server";

export async function BrandIntro() {
  const { t } = await getT();
  return (
    <section aria-labelledby="intro-title" className="mx-auto max-w-[1600px] px-5 py-28 sm:px-8 md:py-40 lg:px-12">
      <div className="grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7 md:pt-24">
          <LineReveal id="intro-title" lines={t.home.introLines} className="statement" />
          <div className="mt-12 md:ml-[18%]">
            <p className="prose-serif">
              {t.home.intro}
            </p>
            <p className="prose-serif mt-6">{t.home.introCoda}</p>
          </div>
        </div>
        <div className="md:col-span-5">
          <Incision className="aspect-[3/4] w-full" parallax={6}>
            <Image
              src="/images/editorial/ram.jpg"
              alt={t.images.ram}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </Incision>
        </div>
      </div>
    </section>
  );
}
