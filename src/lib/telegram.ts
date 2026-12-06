/**
 * Server-only Telegram Bot API delivery (PROJECT.md §6.7, §18).
 * The token is read from the server environment and never reaches the browser.
 */
import { PROJECT_TYPES } from '../data/contact';
import type { ContactInput } from './validations';
import type { Locale } from '../i18n';

function serverEnv(name: 'TELEGRAM_BOT_TOKEN' | 'TELEGRAM_CHAT_ID'): string | undefined {
  // process.env at runtime (Vercel functions), import.meta.env during dev/build.
  const fromProcess = typeof process !== 'undefined' ? process.env?.[name] : undefined;
  const value = fromProcess ?? import.meta.env[name];
  return value?.trim() || undefined;
}

export function telegramConfig() {
  const token = serverEnv('TELEGRAM_BOT_TOKEN');
  const chatId = serverEnv('TELEGRAM_CHAT_ID');
  return token && chatId ? { token, chatId } : null;
}

export function isTelegramDeliveryConfigured(): boolean {
  return telegramConfig() !== null;
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function formatRequest(data: ContactInput, lang: Locale = 'ru'): string {
  const type = PROJECT_TYPES.find((t) => t.value === data.projectType)?.label.ru;
  const lines = [
    '<b>Новая заявка — PEKELNA.WEB</b>',
    '',
    `<b>Имя:</b> ${escapeHtml(data.name)}`,
    `<b>Контакт:</b> ${escapeHtml(data.contact)}`,
    type ? `<b>Тип проекта:</b> ${escapeHtml(type)}` : null,
    data.budget ? `<b>Бюджет:</b> ${escapeHtml(data.budget)}` : null,
    `<b>Версия сайта:</b> ${lang === 'en' ? 'English' : 'Русская'}`,
    '',
    `<b>Задача:</b>`,
    escapeHtml(data.message),
  ];
  return lines.filter((l) => l !== null).join('\n');
}

/** Returns true only when Telegram confirms the message was accepted. */
export async function sendToTelegram(data: ContactInput, lang: Locale = 'ru'): Promise<boolean> {
  const config = telegramConfig();
  if (!config) return false;
  try {
    const res = await fetch(`https://api.telegram.org/bot${config.token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: config.chatId,
        text: formatRequest(data, lang),
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return false;
    const body = (await res.json()) as { ok?: boolean };
    return body.ok === true;
  } catch {
    // Deliberately no logging of the request body (personal data).
    return false;
  }
}
