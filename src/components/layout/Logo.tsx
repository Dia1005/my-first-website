import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="ANATOMIE Rouge № 666, home" className={`group inline-flex flex-col leading-none ${className}`}>
      <span className="didone text-[1.05rem] tracking-[0.42em] sm:text-[1.15rem]">ANATOMIE</span>
      <span className="mt-1 font-[family-name:var(--font-display)] text-[0.8rem] italic tracking-[0.08em] text-soft transition-colors group-hover:text-crimson">
        Rouge № 666
      </span>
    </Link>
  );
}
