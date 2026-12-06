import type { Localized } from '../i18n';
/**
 * Central brand + contact configuration (PROJECT.md §3, §6.7, §26).
 * Telegram: the real link below, or NEXT_PUBLIC_TELEGRAM_URL if set (PROJECT.md §6.7).
 */

function validTelegramUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    const url = new URL(raw.trim());
    const okHost = ['t.me', 'telegram.me'].includes(url.hostname);
    if (url.protocol !== 'https:' || !okHost || url.pathname.length < 2) return null;
    return url.toString();
  } catch {
    return null;
  }
}

/** The designer's Telegram (given by the owner). NEXT_PUBLIC_TELEGRAM_URL overrides it. */
const DEFAULT_TELEGRAM = 'https://t.me/modiva_web';
const rawTelegram = import.meta.env.NEXT_PUBLIC_TELEGRAM_URL || DEFAULT_TELEGRAM;
export const TELEGRAM_URL = validTelegramUrl(rawTelegram);

if (import.meta.env.DEV && !TELEGRAM_URL) {
  console.warn(
    rawTelegram
      ? '[pekelna] NEXT_PUBLIC_TELEGRAM_URL is not a valid https://t.me/… link — Telegram buttons are hidden.'
      : '[pekelna] NEXT_PUBLIC_TELEGRAM_URL is not set — Telegram buttons are hidden, the form is offered instead.',
  );
}

export const SITE = {
  name: 'PEKELNA.WEB',
  short: 'P.W',
} as const;

/** Brand copy per language (PROJECT.md §3). */
export const SITE_TEXT: Localized<{ role: string; roleLabel: string; tagline: string; description: string }> = {
  ru: {
    role: 'Независимый веб-дизайнер',
    roleLabel: 'Независимый веб-дизайнер',
    tagline: 'Не просто сайты. Цифровые пространства с характером.',
    description:
      'PEKELNA.WEB — независимый веб-дизайнер. Создаю сайты с нуля: от идеи и дизайна до разработки и запуска.',
  },
  en: {
    role: 'Independent web designer',
    roleLabel: 'Independent web designer',
    tagline: 'Not just websites. Digital spaces with character.',
    description:
      'PEKELNA.WEB is an independent web designer. Websites built from zero: from the idea and design to development and launch.',
  },
};
