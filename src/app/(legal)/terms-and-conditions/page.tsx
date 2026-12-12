import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Terms and conditions", alternates: { canonical: "/terms-and-conditions" } };

export default function Page() {
  return <LegalPage title="Terms and conditions" />;
}
