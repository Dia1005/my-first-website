"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { navigation, legalLinks } from "@/data/site";
import { useSheet } from "@/hooks/useSheet";
import { useI18n } from "@/i18n/I18nProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { ref, state } = useSheet(open, onClose);
  const { t, href } = useI18n();
  return (
    <dialog ref={ref} data-state={state} className="sheet sheet-full" aria-label={t.common.menu}>
      <div className="flex h-full flex-col px-6 pb-10 pt-6">
        <div className="flex items-center justify-between">
          <LanguageSwitcher onNavigate={onClose} />
          <button type="button" onClick={onClose} className="grid size-11 place-items-center" aria-label={t.common.closeMenu}>
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <nav aria-label={t.nav.main} className="mt-10 flex-1">
          <ul className="space-y-4">
            <li>
              <Link href={href("/")} onClick={onClose} className="statement-sm block">
                {t.common.home}
              </Link>
            </li>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={href(item.href)} onClick={onClose} className="statement-sm block">
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
            <li>
              <Link href={href("/cart")} onClick={onClose} className="statement-sm block">
                {t.nav.bag}
              </Link>
            </li>
          </ul>
        </nav>
        <ul className="grid grid-cols-2 gap-3 text-sm text-ash">
          {legalLinks.map((l) => (
            <li key={l.href}>
              <Link href={href(l.href)} onClick={onClose}>
                {t.legal[l.key]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
