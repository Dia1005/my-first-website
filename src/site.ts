// Единое место для данных дизайнера. Поменяйте здесь — и весь сайт обновится.
export const SITE = {
  name: 'Джуно Вейл',
  firstName: 'Джуно',
  lastName: 'Вейл',
  role: 'Независимый цифровой дизайнер',
  city: 'Лиссабон',
  location: 'Лиссабон ↔ где угодно',
  email: 'hello@junovale.design',
  available: true,
  description:
    'Джуно Вейл — независимый цифровой дизайнер. Громкие айдентики, странные интерфейсы и подвижная типографика для любопытных брендов.',
  disciplines: ['Айдентика', 'Интерфейсы', 'Моушн', 'Шрифтовой дизайн', 'Креативный код', 'Арт-дирекшн'],
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'Telegram', href: 'https://t.me/' },
    { label: 'Are.na', href: 'https://are.na/' },
    { label: 'Behance', href: 'https://behance.net/' },
  ],
};

/** Склонение: plural(5, ['проект', 'проекта', 'проектов']) → 'проектов' */
export function plural(n: number, forms: [string, string, string]) {
  const n10 = n % 10, n100 = n % 100;
  if (n10 === 1 && n100 !== 11) return forms[0];
  if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return forms[1];
  return forms[2];
}
