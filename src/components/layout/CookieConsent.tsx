"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";

const KEY = "anatomie.notice.v1";

/**
 * The site currently sets no analytics or advertising cookies; it only keeps
 * the bag in local storage. If tracking is ever added, this must become a
 * real opt-in consent manager before any such script loads.
 */
export function CookieConsent() {
  const [show, setShow] = useState(false);
  const { t, href } = useI18n();
  useEffect(() => {
    let seen = true;
    try {
      seen = Boolean(localStorage.getItem(KEY));
    } catch {}
    if (seen) return;
    // Wait for the opening sequence so the notice never competes with it.
    const t = setTimeout(() => setShow(true), 3200);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <div
      role="region"
      aria-label={t.cookieNotice.label}
      className="page-enter fixed inset-x-3 bottom-3 z-40 flex items-center gap-4 rounded-[2px] border border-iron bg-deep/95 px-4 py-3 text-xs backdrop-blur sm:left-auto sm:max-w-md"
    >
      <p className="text-soft">
        {t.cookieNotice.text}{" "}
        <Link href={href("/cookies")} className="underline underline-offset-4 hover:text-bone">{t.cookieNotice.more}</Link>
      </p>
      <button
        type="button"
        className="btn btn-ghost min-h-9 shrink-0 px-4 text-[0.65rem]"
        onClick={() => {
          try {
            localStorage.setItem(KEY, "1");
          } catch {}
          setShow(false);
        }}
      >
        {t.cookieNotice.ok}
      </button>
    </div>
  );
}
