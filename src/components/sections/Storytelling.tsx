import Image from "next/image";
import { Incision } from "@/components/animation/Incision";
import { LineReveal } from "@/components/animation/LineReveal";
import { getT } from "@/i18n/server";

/** The editorial sequence: images and fractured lines, read top to bottom. */
export async function Storytelling() {
  const { t } = await getT();
  const [beyond, desire, enter] = t.home.storyLines;
  return (
    <section aria-label={t.home.storyLabel} className="mx-auto max-w-[1600px] px-5 py-28 sm:px-8 md:py-40 lg:px-12">
      <div className="grid gap-y-20 md:grid-cols-12 md:gap-x-8 md:gap-y-32">
        <Incision className="aspect-[9/16] md:col-span-4 md:row-span-2" parallax={8}>
          <Image
            src="/images/editorial/hands.jpg"
            alt={t.images.hands}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        </Incision>

        <div className="md:col-span-7 md:col-start-6 md:self-end">
          <LineReveal as="p" lines={beyond} className="statement-sm" />
        </div>

        <Incision className="duotone aspect-[16/10] md:col-span-7 md:col-start-6">
            <Image
              src="/images/textures/skin.jpg"
              alt={t.images.skin}
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
        </Incision>

        <div className="md:col-span-5 md:col-start-2">
          <LineReveal as="p" lines={desire} className="statement-sm" />
        </div>

        <Incision className="aspect-square md:col-span-4 md:col-start-8 md:mt-24">
          <Image
            src="/images/editorial/eye.jpg"
            alt={t.images.eye}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        </Incision>

        <Incision className="duotone aspect-[9/16] md:col-span-3 md:col-start-1 md:-mt-12">
            <Image
              src="/images/textures/tendon.jpg"
              alt={t.images.tendon}
              fill
              sizes="(min-width: 768px) 25vw, 100vw"
              className="object-cover"
            />
        </Incision>

        <div className="md:col-span-5 md:col-start-5 md:self-center">
          <LineReveal as="p" lines={enter} className="statement-sm" />
        </div>

        <Incision className="aspect-[9/16] md:col-span-3 md:col-start-10" parallax={10}>
          <Image
            src="/images/textures/membrane.jpg"
            alt={t.images.membrane}
            fill
            sizes="(min-width: 768px) 25vw, 100vw"
            className="object-cover"
          />
        </Incision>
      </div>
    </section>
  );
}
