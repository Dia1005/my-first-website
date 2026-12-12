"use client";

import { useI18n } from "@/i18n/I18nProvider";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  const { t } = useI18n();
  return (
    <div className="mx-auto flex min-h-[80svh] max-w-[1600px] flex-col justify-center px-5 pt-28 sm:px-8 lg:px-12">
      <h1 className="statement-sm">{t.error.title}</h1>
      <p className="prose-serif mt-8">{t.error.body}</p>
      <button type="button" onClick={reset} className="btn btn-ghost mt-12 self-start">
        {t.error.retry}
      </button>
    </div>
  );
}
