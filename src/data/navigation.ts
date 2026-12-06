import type { Localized } from '../i18n';

export interface NavItem {
  /** Path without the language prefix (see i18n/localizePath) */
  href: string;
  label: string;
  /** Mono index shown next to the label */
  index: string;
}

export const MAIN_NAV: Localized<NavItem[]> = {
  ru: [
    { href: '/work/', label: 'Работы', index: '01' },
    { href: '/services/', label: 'Услуги', index: '02' },
    { href: '/about/', label: 'Обо мне', index: '03' },
    { href: '/contact/', label: 'Контакты', index: '04' },
  ],
  en: [
    { href: '/work/', label: 'Work', index: '01' },
    { href: '/services/', label: 'Services', index: '02' },
    { href: '/about/', label: 'About', index: '03' },
    { href: '/contact/', label: 'Contact', index: '04' },
  ],
};

/** Secondary links (footer, mobile menu) */
export const SECONDARY_NAV: Localized<NavItem[]> = {
  ru: [
    { href: '/', label: 'Главная', index: '00' },
    { href: '/process/', label: 'Процесс работы', index: '05' },
  ],
  en: [
    { href: '/', label: 'Home', index: '00' },
    { href: '/process/', label: 'Process', index: '05' },
  ],
};

export const LEGAL_NAV: Localized<{ href: string; label: string }[]> = {
  ru: [{ href: '/privacy/', label: 'Политика конфиденциальности' }],
  en: [{ href: '/privacy/', label: 'Privacy policy' }],
};
