"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Masked line-by-line rise for large statements. Pass each line separately. */
export function LineReveal({
  lines,
  as: Tag = "h2",
  className = "",
  id,
}: {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el.querySelectorAll("[data-line]"),
        { yPercent: 105 },
        { yPercent: 0, duration: 1.3, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 85%", once: true } },
      );
    });
    return () => mm.revert();
  }, []);
  return (
    <Tag ref={ref} id={id} className={className}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]" aria-hidden>
          <span data-line className="block">
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}
