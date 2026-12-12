"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";

export function Logo({ className = "" }: { className?: string }) {
  const { t, href } = useI18n();
  return (
    <Link href={href("/")} className={`group inline-flex flex-col leading-none ${className}`}>
      <span className="didone text-[1.05rem] tracking-[0.42em] sm:text-[1.15rem]">ANATOMIE</span>
      <span className="mt-1 font-[family-name:var(--font-display)] text-[0.8rem] italic tracking-[0.08em] text-soft transition-colors group-hover:text-crimson">
        Rouge #666
      </span>
      <span className="sr-only">{t.common.logoHome}</span>
    </Link>
  );
}
