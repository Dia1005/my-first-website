import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { Pending } from "@/components/ui/Pending";

export const metadata: Metadata = { title: "Cookies", alternates: { canonical: "/cookies" } };

export default function Page() {
  return (
    <LegalPage title="Cookies">
      <p>This describes how this website currently stores information on your device.</p>
      <h2>What we store</h2>
      <p>
        Your bag (the products and quantities you&rsquo;ve added) is kept in your browser&rsquo;s local storage, so it&rsquo;s
        still there when you return. A second entry remembers that you&rsquo;ve seen the storage notice. Neither contains
        personal or payment information, and neither is sent to us until you check out.
      </p>
      <h2>What we don&rsquo;t use</h2>
      <p>The site doesn&rsquo;t use analytics, advertising or tracking cookies.</p>
      <h2>Payment</h2>
      <p>
        When you pay, you&rsquo;re taken to our payment provider&rsquo;s secure page, which may set its own cookies under its
        own policy.
      </p>
      <h2>Full policy</h2>
      <p>
        <Pending field="legal:cookies-full">The complete cookie policy will be published here before ordering opens.</Pending>
      </p>
    </LegalPage>
  );
}
