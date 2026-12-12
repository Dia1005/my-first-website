import Image from "next/image";
import { Incision } from "@/components/animation/Incision";
import { LineReveal } from "@/components/animation/LineReveal";

export function BrandIntro() {
  return (
    <section aria-labelledby="intro-title" className="mx-auto max-w-[1600px] px-5 py-28 sm:px-8 md:py-40 lg:px-12">
      <div className="grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-7 md:pt-24">
          <LineReveal id="intro-title" lines={["Beauty has", "a darker", "side."]} className="statement" />
          <div className="mt-12 md:ml-[18%]">
            <p className="prose-serif">
              ANATOMIE is drawn to what lies beneath the surface: the pulse under the skin, the warmth a body leaves in a
              room, the trace that remains after someone has gone.
            </p>
            <p className="prose-serif mt-6">Here, beauty is never only pretty.</p>
          </div>
        </div>
        <div className="md:col-span-5">
          <Incision className="aspect-[3/4] w-full" parallax={6}>
            <Image
              src="/images/editorial/ram.jpg"
              alt="A horned ram rendered in deep red fur, mouth open in a silent scream against black."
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
