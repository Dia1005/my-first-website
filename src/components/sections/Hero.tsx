import Link from "next/link";
import { HeroVideo } from "./HeroVideo";
import { getT } from "@/i18n/server";
import { localePath } from "@/i18n";

export async function Hero() {
  const { lang, t } = await getT();
  const lines = t.home.heroLines;
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex min-h-[640px] h-[100svh] items-end overflow-hidden">
      <HeroVideo />
      <div
        aria-hidden
        className="absolute inset-0 -z-0 bg-[linear-gradient(90deg,rgb(5_5_5/0.92)_0%,rgb(5_5_5/0.55)_45%,rgb(5_5_5/0.1)_100%),linear-gradient(0deg,#050505_0%,transparent_40%)]"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
        <h1 id="hero-title" className="statement">
          <span className="sr-only">{lines.join(" ")}</span>
          {lines.map((line, i) => (
            <span key={line} className="hero-line" aria-hidden style={{ "--i": i } as React.CSSProperties}>
              <span>{line}</span>
            </span>
          ))}
        </h1>
        <p className="hero-fade prose-serif mt-8" style={{ "--i": 0 } as React.CSSProperties}>
          <span className="didone text-bone">ANATOMIE Rouge #666.</span> {t.home.heroTagline}
        </p>
        <div className="hero-fade mt-10 flex flex-col gap-3 sm:flex-row" style={{ "--i": 1 } as React.CSSProperties}>
          <Link href="#fragrance" className="btn btn-primary">
            {t.common.discoverFragrance}
          </Link>
          <Link href={localePath(lang, "/collection")} className="btn btn-ghost">
            {t.home.exploreCollection}
          </Link>
        </div>
      </div>
    </section>
  );
}
