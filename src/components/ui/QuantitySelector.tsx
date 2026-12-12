"use client";

import { Minus, Plus } from "lucide-react";
import { MAX_QTY } from "@/lib/validation";
import { useI18n } from "@/i18n/I18nProvider";

export function QuantitySelector({
  value,
  onChange,
  label,
  disabled,
  size = "md",
}: {
  value: number;
  onChange: (v: number) => void;
  label?: string;
  disabled?: boolean;
  size?: "sm" | "md";
}) {
  const { t } = useI18n();
  const h = size === "sm" ? "h-10" : "h-[3.25rem]";
  return (
    <div role="group" aria-label={label ?? t.quantity.label} className={`inline-flex items-center border border-iron ${h} rounded-[2px]`}>
      <button
        type="button"
        className="grid h-full w-11 place-items-center text-soft hover:text-bone disabled:opacity-30"
        onClick={() => onChange(Math.max(1, value - 1))}
        disabled={disabled || value <= 1}
        aria-label={t.quantity.decrease}
      >
        <Minus aria-hidden className="size-3.5" />
      </button>
      <output aria-live="polite" className="w-8 text-center tabular-nums text-sm">
        {value}
      </output>
      <button
        type="button"
        className="grid h-full w-11 place-items-center text-soft hover:text-bone disabled:opacity-30"
        onClick={() => onChange(Math.min(MAX_QTY, value + 1))}
        disabled={disabled || value >= MAX_QTY}
        aria-label={t.quantity.increase}
      >
        <Plus aria-hidden className="size-3.5" />
      </button>
    </div>
  );
}
