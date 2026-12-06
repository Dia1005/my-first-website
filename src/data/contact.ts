import type { ProjectType } from '../types/contact';
import type { Localized } from '../i18n';

export const PROJECT_TYPES: { value: ProjectType; label: Localized<string> }[] = [
  { value: 'landing', label: { ru: 'Лендинг', en: 'Landing Page' } },
  { value: 'business', label: { ru: 'Сайт для бизнеса', en: 'Business Website' } },
  { value: 'corporate', label: { ru: 'Корпоративный сайт', en: 'Corporate Website' } },
  { value: 'portfolio', label: { ru: 'Портфолио', en: 'Portfolio' } },
  { value: 'ecommerce', label: { ru: 'Интернет-магазин', en: 'E-commerce' } },
  { value: 'redesign', label: { ru: 'Редизайн', en: 'Redesign' } },
  { value: 'other', label: { ru: 'Другое', en: 'Other' } },
];

/** Shared by the client-side checks and the server schema. */
export const LIMITS = {
  name: { min: 2, max: 80 },
  contact: { min: 3, max: 120 },
  message: { min: 10, max: 2000 },
  budget: { max: 80 },
};

/** Form messages. Plural forms live in the form script (they differ per language). */
const messagesRu = {
  required: 'Заполните это поле',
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

export const MESSAGES: Localized<typeof messagesRu> = {
  ru: messagesRu,
  en: {
    required: 'Please fill in this field',
    consent: 'Consent to data processing is required',
    sending: 'Sending…',
    success: 'Your request has been sent. I’ll get back to you via the contact you provided.',
    errors: {
      validation: 'Please check the fields marked below.',
      rate_limited: 'Too many attempts. Please try again in a few minutes.',
      not_configured: 'Request delivery is not set up yet. Your request was not sent.',
      delivery_failed: 'The request could not be delivered. Please try again a little later.',
      bad_request: 'The request could not be processed. Please reload the page and try again.',
      network: 'No connection to the server. Your request was not sent.',
    },
    demo: 'Demo mode: request delivery is not connected yet, so your request was not sent.',
  },
};
