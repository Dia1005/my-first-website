"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** A slow band of light that crosses the product as the section scrolls by. */
export function LightSweep() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        { xPercent: -120 },
        { xPercent: 120, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top 80%", end: "bottom 20%", scrub: true } },
      );
    });
    return () => mm.revert();
  }, []);
  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-y-0 left-0 z-10 w-full -translate-x-[120%] bg-[linear-gradient(100deg,transparent_35%,rgb(233_227_225/0.08)_50%,transparent_65%)] mix-blend-screen"
    />
  );
}
