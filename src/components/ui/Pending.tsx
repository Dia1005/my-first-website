"use client";

import { useI18n } from "@/i18n/I18nProvider";

/**
 * Marks information the business has not yet supplied.
 * Customers see an honest "to be announced"; in development the slot is
 * outlined so placeholders are impossible to miss before launch.
 */
export function Pending({ children, field }: { children?: React.ReactNode; field: string }) {
  const { t } = useI18n();
  const dev = process.env.NODE_ENV !== "production";
  return (
    <span
      data-placeholder={field}
      title={dev ? t.common.placeholderTitle(field) : undefined}
      className={`text-ash italic font-[family-name:var(--font-display)] ${
        dev ? "outline outline-1 outline-dashed outline-blood/70 outline-offset-2" : ""
      }`}
    >
      {children ?? t.common.tba}
    </span>
  );
}
