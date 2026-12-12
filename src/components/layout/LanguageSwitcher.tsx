"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, locales, localePath, stripLocale } from "@/i18n";
import { useI18n } from "@/i18n/I18nProvider";

/** EN / RU. Keeps the visitor on the same page and remembers the choice. */
export function LanguageSwitcher({ className = "", onNavigate }: { className?: string; onNavigate?: () => void }) {
  const { lang, t } = useI18n();
  const path = stripLocale(usePathname() ?? "/");
  return (
    <nav aria-label={t.common.language} className={className}>
      <ul className="flex items-center gap-1 text-xs tracking-[0.14em]">
        {locales.map((l, i) => (
          <li key={l} className="flex items-center gap-1">
            {i > 0 && (
              <span aria-hidden className="text-iron">
                /
              </span>
            )}
            <Link
              href={localePath(l, path)}
              hrefLang={l}
              lang={l}
              aria-label={`${l.toUpperCase()}, ${t.common.languageNames[l]}`}
              aria-current={l === lang ? "true" : undefined}
              onClick={() => {
                document.cookie = `${LOCALE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
                onNavigate?.();
              }}
              className={`grid min-h-11 min-w-8 place-items-center ${l === lang ? "text-bone" : "text-ash hover:text-bone"}`}
            >
              {l.toUpperCase()}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
