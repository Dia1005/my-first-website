import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Write to ANATOMIE.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const details = [
    { label: "Email", value: site.email, href: site.email ? `mailto:${site.email}` : null },
    { label: "Phone", value: site.phone, href: site.phone ? `tel:${site.phone.replace(/\s/g, "")}` : null },
    { label: "Address", value: site.address, href: null },
  ].filter((d) => d.value);
  return (
    <div className="mx-auto max-w-[1600px] px-5 pb-28 pt-36 sm:px-8 md:pt-48 lg:px-12">
      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <h1 className="statement">Write to us</h1>
          <p className="prose-serif mt-10">Questions about the fragrance, an order, or anything else. We read every message.</p>
          {details.length > 0 && (
            <dl className="mt-12 space-y-4">
              {details.map((d) => (
                <div key={d.label}>
                  <dt className="meta">{d.label}</dt>
                  <dd>{d.href ? <a href={d.href} className="link-quiet">{d.value}</a> : d.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="md:col-span-6 md:col-start-7 md:pt-6">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
