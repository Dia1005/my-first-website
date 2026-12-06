/**
 * Privacy notice (PROJECT.md §19). Deliberately contains no invented legal entity, address
 * or registration data: fill those in once the actual jurisdiction is known.
 */
import type { Localized } from '../i18n';

export const PRIVACY_UPDATED = '2026-12-06';

interface Privacy {
  sections: { h: string; p: string }[];
  rights: { h: string; p: string };
  note: string;
}

export const PRIVACY: Localized<Privacy> = {
  ru: {
    sections: [
      {
        h: 'Какие данные собираются',
        p: 'Сайт собирает только те данные, которые вы сами указываете в форме заявки: имя, контакт для связи (например, Telegram, телефон или e-mail), тип проекта, примерный бюджет и описание задачи.',
      },
      {
        h: 'Зачем они нужны',
        p: 'Данные используются исключительно для того, чтобы ответить на заявку и обсудить проект. Они не используются для рассылок и не передаются третьим лицам для маркетинга.',
      },
      {
        h: 'Как передаются и хранятся',
        p: 'Заявка передаётся по защищённому соединению (HTTPS) и доставляется владельцу сайта через Telegram Bot API. Сайт не хранит заявки в собственной базе данных. Для защиты от спама IP-адрес отправителя кратковременно используется в памяти сервера, чтобы ограничить частоту отправок, и не сохраняется. Обработка сообщений в Telegram регулируется политикой конфиденциальности Telegram.',
      },
      {
        h: 'Cookies и аналитика',
        p: 'Сайт не использует рекламные или аналитические cookies. В браузере сохраняется только техническая отметка о том, что заставка загрузки уже была показана (sessionStorage), — она удаляется при закрытии вкладки. Если в будущем будет подключена аналитика, эта страница будет обновлена, а необязательные cookies можно будет отключить.',
      },
    ],
    rights: {
      h: 'Ваши права',
      p: 'Вы можете попросить удалить переписку и данные, отправленные через форму, написав по тому же каналу связи',
    },
    note: 'Сведения о владельце сайта и применимой юрисдикции будут добавлены после их определения.',
  },
  en: {
    sections: [
      {
        h: 'What data is collected',
        p: 'The site collects only the data you enter in the request form yourself: your name, a contact (for example Telegram, phone or e-mail), the project type, an approximate budget and a description of the task.',
      },
      {
        h: 'Why it is needed',
        p: 'The data is used solely to reply to your request and discuss the project. It is not used for mailings and is not passed to third parties for marketing.',
      },
      {
        h: 'How it is transmitted and stored',
        p: 'The request is sent over a secure connection (HTTPS) and delivered to the site owner via the Telegram Bot API. The site does not keep requests in a database of its own. To protect against spam, the sender’s IP address is briefly held in server memory to limit how often requests can be sent, and is not stored. Messages in Telegram are handled under Telegram’s privacy policy.',
      },
      {
        h: 'Cookies and analytics',
        p: 'The site does not use advertising or analytics cookies. The browser keeps only a technical note that the loading screen has already been shown (sessionStorage); it is removed when the tab is closed. If analytics is added in the future, this page will be updated and optional cookies can be turned off.',
      },
    ],
    rights: {
      h: 'Your rights',
      p: 'You can ask for the conversation and the data sent through the form to be deleted by writing through the same channel',
    },
    note: 'Details of the site owner and the applicable jurisdiction will be added once they are determined.',
  },
};
