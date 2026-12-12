import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { getT } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  return pageMetadata(lang, "/shipping-and-returns", { title: t.legal.shippingTitle });
}

export default async function Page() {
  const { t } = await getT();
  return <LegalPage title={t.legal.shippingTitle} field="shipping-and-returns" />;
}
