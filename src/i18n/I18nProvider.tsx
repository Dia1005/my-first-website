"use client";

import { createContext, useContext, useMemo } from "react";
import { getDictionary, localePath, type Dictionary, type Locale } from "./index";

type I18nValue = { lang: Locale; t: Dictionary; href: (path: string) => string };

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ lang, children }: { lang: Locale; children: React.ReactNode }) {
  const value = useMemo(() => ({ lang, t: getDictionary(lang), href: (p: string) => localePath(lang, p) }), [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
