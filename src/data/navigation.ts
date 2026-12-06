export interface NavItem {
  href: string;
  label: string;
  /** Mono index shown next to the label */
  index: string;
}

export const MAIN_NAV: NavItem[] = [
  { href: '/work/', label: 'Работы', index: '01' },
  { href: '/services/', label: 'Услуги', index: '02' },
  { href: '/about/', label: 'Обо мне', index: '03' },
  { href: '/contact/', label: 'Контакты', index: '04' },
];

/** Secondary links (footer, mobile menu) */
export const SECONDARY_NAV: NavItem[] = [
  { href: '/', label: 'Главная', index: '00' },
  { href: '/process/', label: 'Процесс работы', index: '05' },
];

export const LEGAL_NAV = [{ href: '/privacy/', label: 'Политика конфиденциальности' }];
