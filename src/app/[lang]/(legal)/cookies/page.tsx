import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { Pending } from "@/components/ui/Pending";
import { getT } from "@/i18n/server";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getT();
  return pageMetadata(lang, "/cookies", { title: t.legal.cookiesTitle });
}

export default async function Page() {
  const { t } = await getT();
  const c = t.legal.cookiesPage;
  return (
    <LegalPage title={t.legal.cookiesTitle} field="cookies">
      <p>{c.intro}</p>
      <h2>{c.storeTitle}</h2>
      <p>{c.store}</p>
      <h2>{c.notUsedTitle}</h2>
      <p>{c.notUsed}</p>
      <h2>{c.paymentTitle}</h2>
      <p>{c.payment}</p>
      <h2>{c.fullTitle}</h2>
      <p>
        <Pending field="legal:cookies-full">{c.full}</Pending>
      </p>
    </LegalPage>
  );
}
