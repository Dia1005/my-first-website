import Link from "next/link";
import { Logo } from "./Logo";
import { legalLinks, navigation, site } from "@/data/site";
import { getT } from "@/i18n/server";
import { localePath } from "@/i18n";

export async function Footer() {
  const { lang, t } = await getT();
  const href = (p: string) => localePath(lang, p);
  return (
    <footer className="border-t border-iron bg-void">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 py-16 sm:px-8 md:grid-cols-12 lg:px-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="prose-serif mt-8 text-[1.15rem]">{t.footer.tagline}</p>
        </div>
        <nav aria-label={t.nav.footer} className="md:col-span-3">
          <h2 className="meta mb-4">{t.footer.explore}</h2>
          <ul className="space-y-2 text-sm">
            {navigation.map((n) => (
              <li key={n.href}>
                <Link href={href(n.href)} className="link-quiet text-soft hover:text-bone">
                  {t.nav[n.key]}
                </Link>
              </li>
            ))}
            <li>
              <Link href={href("/cart")} className="link-quiet text-soft hover:text-bone">
                {t.nav.bag}
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label={t.nav.legal} className="md:col-span-3">
          <h2 className="meta mb-4">{t.footer.information}</h2>
          <ul className="space-y-2 text-sm">
            {legalLinks.map((n) => (
              <li key={n.href}>
                <Link href={href(n.href)} className="link-quiet text-soft hover:text-bone">
                  {t.legal[n.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {site.social.length > 0 && (
          <ul className="md:col-span-12 flex gap-6 text-sm">
            {site.social.map((s) => (
              <li key={s.href}>
                <a href={s.href} rel="noopener noreferrer" target="_blank" className="link-quiet text-soft">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mx-auto flex max-w-[1600px] flex-col justify-between gap-2 border-t border-iron/60 px-5 py-6 text-xs text-ash sm:flex-row sm:px-8 lg:px-12">
        <p>
          © {new Date().getFullYear()} {site.legalEntity ?? site.name}
        </p>
        <p className="didone tracking-[0.3em]">#666</p>
      </div>
    </footer>
  );
}
