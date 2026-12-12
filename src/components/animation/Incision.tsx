"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll reveal for images: the frame opens from a vertical centre cut,
 * echoing the loader. Content is fully visible without JS or with reduced motion.
 */
export function Incision({
  children,
  className = "",
  parallax = 0,
}: {
  children: React.ReactNode;
  className?: string;
  /** Inner drift in percent while scrolling through (0 = none). */
  parallax?: number;
}) {
  const root = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const media = inner.current;
    if (!el || !media) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        el,
        { clipPath: "inset(0% 50% 0% 50%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: "expo.inOut",
          scrollTrigger: { trigger: el, start: "top 82%", once: true },
        },
      );
      gsap.fromTo(media, { scale: 1.18 }, {
        scale: 1,
        duration: 2,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 82%", once: true },
      });
      if (parallax) {
        gsap.fromTo(
          media,
          { yPercent: -parallax },
          { yPercent: parallax, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
        );
      }
    });
    return () => mm.revert();
  }, [parallax]);

  return (
    <div ref={root} className={`relative overflow-hidden ${className}`}>
      <div ref={inner} className="absolute inset-[-8%_0] will-change-transform">
        {children}
      </div>
    </div>
  );
}
