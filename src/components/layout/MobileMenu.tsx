"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { navigation, legalLinks } from "@/data/site";
import { useSheet } from "@/hooks/useSheet";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { ref, state } = useSheet(open, onClose);
  return (
    <dialog ref={ref} data-state={state} className="sheet sheet-full" aria-label="Menu">
      <div className="flex h-full flex-col px-6 pb-10 pt-6">
        <div className="flex justify-end">
          <button type="button" onClick={onClose} className="grid size-11 place-items-center" aria-label="Close menu">
            <X aria-hidden className="size-5" />
          </button>
        </div>
        <nav aria-label="Main" className="mt-10 flex-1">
          <ul className="space-y-4">
            <li>
              <Link href="/" onClick={onClose} className="statement-sm block">
                Home
              </Link>
            </li>
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={onClose} className="statement-sm block">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/cart" onClick={onClose} className="statement-sm block">
                Bag
              </Link>
            </li>
          </ul>
        </nav>
        <ul className="grid grid-cols-2 gap-3 text-sm text-ash">
          {legalLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={onClose}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
