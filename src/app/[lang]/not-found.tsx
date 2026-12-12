"use client";

import Link from "next/link";
import { useI18n } from "@/i18n/I18nProvider";

export default function NotFound() {
  const { t, href } = useI18n();
  return (
    <div className="mx-auto flex min-h-[80svh] max-w-[1600px] flex-col justify-center px-5 pt-28 sm:px-8 lg:px-12">
      <p className="didone text-2xl text-crimson">404</p>
      <h1 className="statement mt-6">{t.notFound.title}</h1>
      <p className="prose-serif mt-8">{t.notFound.body}</p>
      <Link href={href("/")} className="btn btn-ghost mt-12 self-start">
        {t.common.returnHome}
      </Link>
    </div>
  );
}
