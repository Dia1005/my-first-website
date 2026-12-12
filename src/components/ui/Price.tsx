"use client";

import { formatMoney } from "@/lib/money";
import { useI18n } from "@/i18n/I18nProvider";
import { Pending } from "./Pending";

export function Price({ minor, currency, className }: { minor: number | null; currency: string | null; className?: string }) {
  const { lang, t } = useI18n();
  if (minor === null || currency === null) return <Pending field="price">{t.common.priceTba}</Pending>;
  return <span className={className}>{formatMoney(minor, currency, lang)}</span>;
}
