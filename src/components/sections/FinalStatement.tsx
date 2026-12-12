import Image from "next/image";
import Link from "next/link";
import { LineReveal } from "@/components/animation/LineReveal";
import { getT } from "@/i18n/server";
import { localePath } from "@/i18n";

export async function FinalStatement() {
  const { lang, t } = await getT();
  return (
    <section aria-labelledby="final-title" className="relative isolate flex min-h-[90svh] items-center overflow-hidden">
      <Image src="/images/textures/helix.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover object-center opacity-50" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_10%,#050505_75%)]" />
      <div className="mx-auto w-full max-w-[1600px] px-5 text-center sm:px-8 lg:px-12">
        <LineReveal id="final-title" lines={t.home.finalLines} className="statement mx-auto" />
        <Link href={localePath(lang, "/product/anatomie-rouge-666")} className="btn btn-ghost mt-14">
          {t.home.finalCta}
        </Link>
      </div>
    </section>
  );
}
