"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Background film. Stays on its poster frame when reduced motion is on. */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const v = video.current;
    const w = wrap.current;
    if (!v || !w) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      v.play().catch(() => {});
      gsap.to(w, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: { trigger: w.parentElement, start: "top top", end: "bottom top", scrub: true },
      });
      return () => v.pause();
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0 will-change-transform">
      <video
        ref={video}
        className="hero-media h-full w-full object-cover object-[80%_50%] opacity-90 md:object-center"
        poster="/video/helix-poster.jpg"
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden
        tabIndex={-1}
      >
        <source src="/video/helix.webm" type="video/webm" />
        <source src="/video/helix.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
