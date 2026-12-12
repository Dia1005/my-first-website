import Image from "next/image";
import { Incision } from "@/components/animation/Incision";
import { LineReveal } from "@/components/animation/LineReveal";

/** The editorial sequence: images and fractured lines, read top to bottom. */
export function Storytelling() {
  return (
    <section aria-label="Editorial" className="mx-auto max-w-[1600px] px-5 py-28 sm:px-8 md:py-40 lg:px-12">
      <div className="grid gap-y-20 md:grid-cols-12 md:gap-x-8 md:gap-y-32">
        <Incision className="aspect-[9/16] md:col-span-4 md:row-span-2" parallax={8}>
          <Image
            src="/images/editorial/hands.jpg"
            alt="Dark hands pressing outward through a glowing red membrane."
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        </Incision>

        <div className="md:col-span-7 md:col-start-6 md:self-end">
          <LineReveal as="p" lines={["Beyond the", "ordinary."]} className="statement-sm" />
        </div>

        <Incision className="duotone aspect-[16/10] md:col-span-7 md:col-start-6">
            <Image
              src="/images/textures/skin.jpg"
              alt="Extreme close-up of skin, its folds and ridges in raking light."
              fill
              sizes="(min-width: 768px) 58vw, 100vw"
              className="object-cover"
            />
        </Incision>

        <div className="md:col-span-5 md:col-start-2">
          <LineReveal as="p" lines={["A different", "kind of", "desire."]} className="statement-sm" />
        </div>

        <Incision className="aspect-square md:col-span-4 md:col-start-8 md:mt-24">
          <Image
            src="/images/editorial/eye.jpg"
            alt="A red-lit eye; in its reflection, two hands press against glass."
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        </Incision>

        <Incision className="duotone aspect-[9/16] md:col-span-3 md:col-start-1 md:-mt-12">
            <Image
              src="/images/textures/tendon.jpg"
              alt="Fibres of a tendon drawn apart into fine translucent threads."
              fill
              sizes="(min-width: 768px) 25vw, 100vw"
              className="object-cover"
            />
        </Incision>

        <div className="md:col-span-5 md:col-start-5 md:self-center">
          <LineReveal as="p" lines={["Enter the", "anatomie."]} className="statement-sm" />
        </div>

        <Incision className="aspect-[9/16] md:col-span-3 md:col-start-10" parallax={10}>
          <Image
            src="/images/textures/membrane.jpg"
            alt="Abstract red filaments looping through darkness like tissue under a microscope."
            fill
            sizes="(min-width: 768px) 25vw, 100vw"
            className="object-cover"
          />
        </Incision>
      </div>
    </section>
  );
}
