import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Bodoni_Moda, Cormorant_Garamond, Manrope } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { I18nProvider } from "@/i18n/I18nProvider";
import { getDictionary, hasLocale, languageAlternates, locales } from "@/i18n";
import { site } from "@/data/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
// Bodoni Moda has no Cyrillic; it only ever sets the Latin brand mark.
const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--font-bodoni", display: "swap" });
const manrope = Manrope({ subsets: ["latin", "cyrillic"], variable: "--font-manrope", display: "swap" });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).meta;
  return {
    metadataBase: new URL(site.url),
    title: { default: t.title, template: `%s | ${site.name}` },
    description: t.description,
    alternates: { canonical: `/${lang}`, languages: languageAlternates("/") },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: t.title,
      description: t.description,
      url: `/${lang}`,
      locale: lang === "ru" ? "ru_RU" : "en_GB",
    },
    twitter: { card: "summary_large_image", title: t.title, description: t.description },
  };
}

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <html lang={lang} className={`${cormorant.variable} ${bodoni.variable} ${manrope.variable}`}>
      <body>
        <I18nProvider lang={lang}>
          <div id="scroll-sentinel" aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-20" />
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-bone focus:px-4 focus:py-2 focus:text-void">
            {t.common.skipToContent}
          </a>
          <CartProvider>
            <Header />
            <main id="main">{children}</main>
            <Footer />
            <CartDrawer />
            <CookieConsent />
          </CartProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
