import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "Shipping and returns", alternates: { canonical: "/shipping-and-returns" } };

export default function Page() {
  return <LegalPage title="Shipping and returns" />;
}
