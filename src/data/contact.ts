import type { ProjectType } from '../types/contact';

export const PROJECT_TYPES: { value: ProjectType; label: string }[] = [
  { value: 'landing', label: 'Landing Page' },
  { value: 'business', label: 'Business Website' },
  { value: 'corporate', label: 'Corporate Website' },
  { value: 'portfolio', label: 'Portfolio' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'redesign', label: 'Redesign' },
  { value: 'other', label: 'Other' },
];

/** Shared by the client-side checks and the server schema. */
export const LIMITS = {
  name: { min: 2, max: 80 },
  contact: { min: 3, max: 120 },
  message: { min: 10, max: 2000 },
  budget: { max: 80 },
};

export const MESSAGES = {
  required: 'Заполните это поле',
  tooShort: (n: number) => {
    const m10 = n % 10, m100 = n % 100;
    const w = m10 === 1 && m100 !== 11 ? 'символ' : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? 'символа' : 'символов';
    return `Минимум ${n} ${w}`;
  },
  tooLong: (n: number) => `Максимум ${n} символов`,
  consent: 'Нужно согласие на обработку данных',
  sending: 'Отправка…',
  success: 'Заявка отправлена. Я свяжусь с вами по указанному контакту.',
  errors: {
    validation: 'Проверьте поля, отмеченные ниже.',
    rate_limited: 'Слишком много попыток. Попробуйте через несколько минут.',
    not_configured: 'Отправка заявок пока не настроена. Заявка не отправлена.',
    delivery_failed: 'Не удалось доставить заявку. Попробуйте ещё раз чуть позже.',
    bad_request: 'Не удалось обработать заявку. Обновите страницу и попробуйте снова.',
    network: 'Нет соединения с сервером. Заявка не отправлена.',
  },
  demo: 'Демо-режим: приём заявок ещё не подключён, поэтому заявка не отправлена.',
};
