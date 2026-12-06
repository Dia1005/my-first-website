/** Page copy that is not a list (PROJECT.md §20.3: keep text out of markup). */
import type { Localized } from '../i18n';

const homeRu = {
  hero: {
    label: 'Independent web designer',
    heading: ['Digital', 'experience', 'with character.'],
    sub: 'Создаю современные сайты с нуля — от идеи и дизайна до полноценного запуска.',
    primary: 'Смотреть работы',
    secondary: 'Обсудить проект',
  },
  manifesto: {
    label: 'Manifesto',
    heading: 'Хороший сайт — это больше, чем просто интерфейс.',
    text: 'Это первое впечатление о бренде, способ коммуникации с аудиторией и пространство, в котором каждая деталь имеет значение.',
  },
  work: {
    label: 'Selected work',
    heading: 'Selected work',
    emptyHeading: 'Портфолио в подготовке.',
    emptyText:
      'Здесь появятся реальные проекты — без выдуманных кейсов и чужих логотипов. Ваш может стать одним из первых.',
    emptyCta: 'Обсудить проект',
  },
  services: { label: 'Services', heading: 'What I do' },
  philosophy: {
    label: 'Philosophy',
    quote: 'Я верю, что цифровой продукт должен не просто выполнять свою функцию. Он должен иметь собственный характер.',
  },
  process: { label: 'Process', heading: 'From idea to launch', cta: 'Подробнее о процессе' },
  final: {
    heading: ["Let's create", 'something', 'different.'],
    sub: 'Есть идея для нового проекта? Давайте обсудим её.',
    telegram: 'Написать в Telegram',
    form: 'Оставить заявку',
  },
};

export const HOME: Localized<typeof homeRu> = {
  ru: homeRu,
  en: {
    hero: {
      label: 'Independent web designer',
      heading: ['Digital', 'experience', 'with character.'],
      sub: 'I create modern websites from zero — from the idea and design to a complete launch.',
      primary: 'View work',
      secondary: 'Discuss a project',
    },
    manifesto: {
      label: 'Manifesto',
      heading: 'A good website is more than just an interface.',
      text: "It is a brand's first impression, a way to speak with its audience and a space where every detail matters.",
    },
    work: {
      label: 'Selected work',
      heading: 'Selected work',
      emptyHeading: 'Portfolio in preparation.',
      emptyText:
        'Real projects will appear here — no invented case studies, no borrowed logos. Yours could be one of the first.',
      emptyCta: 'Discuss a project',
    },
    services: { label: 'Services', heading: 'What I do' },
    philosophy: {
      label: 'Philosophy',
      quote: 'I believe a digital product should do more than perform its function. It should have a character of its own.',
    },
    process: { label: 'Process', heading: 'From idea to launch', cta: 'More about the process' },
    final: {
      heading: ["Let's create", 'something', 'different.'],
      sub: "Have an idea for a new project? Let's talk it through.",
      telegram: 'Message on Telegram',
      form: 'Send a request',
    },
  },
};

const aboutRu = {
  hero: {
    heading: ['The person', 'behind', 'the pixels.'],
    sub: 'Независимый веб-дизайнер. Создаю цифровые продукты с нуля.',
  },
  intro: [
    'PEKELNA.WEB — это независимая практика веб-дизайна. Я проектирую и разрабатываю сайты с нуля и веду проект до запуска.',
    'Каждый сайт для меня — отдельная визуальная система. Сначала я разбираюсь в задаче и аудитории, затем ищу характер: типографику, композицию, движение. И только потом — детали, которые делают работу цельной.',
    'Мне важно, чтобы сайт производил впечатление и при этом оставался понятным, быстрым и удобным на любом экране.',
  ],
  principles: [
    { title: 'Индивидуальный подход', text: 'Никаких шаблонов: решение строится вокруг вашей задачи.' },
    { title: 'Внимание к деталям', text: 'Отступы, состояния, переходы — всё имеет значение.' },
    { title: 'Функциональность', text: 'Красота не должна мешать сайту работать.' },
    { title: 'Современная эстетика', text: 'Актуальный визуальный язык без погони за трендами.' },
    { title: 'Понятная логика', text: 'Посетитель быстро находит то, ради чего пришёл.' },
    { title: 'Техническое качество', text: 'Чистый код, скорость и адаптивность.' },
  ],
  matters: [
    { title: 'Design', text: 'Форма, которая запоминается.' },
    { title: 'Function', text: 'Каждый элемент на своём месте.' },
    { title: 'Experience', text: 'Ощущение от взаимодействия.' },
    { title: 'Details', text: 'Из них складывается целое.' },
  ],
  visualNote: 'Место для авторской фотографии. Пока здесь — абстрактный визуал.',
  cta: { heading: 'Есть идея? Давайте создадим её вместе.', button: 'Связаться' },
};

export const ABOUT: Localized<typeof aboutRu> = {
  ru: aboutRu,
  en: {
    hero: {
      heading: ['The person', 'behind', 'the pixels.'],
      sub: 'Independent web designer. I build digital products from zero.',
    },
    intro: [
      'PEKELNA.WEB is an independent web design practice. I design and develop websites from zero and take each project all the way to launch.',
      'Every website is a visual system of its own. First I get to know the task and the audience, then I look for the character: typography, composition, motion. Only after that come the details that make the work whole.',
      'What matters to me is a site that leaves an impression while staying clear, fast and easy to use on any screen.',
    ],
    principles: [
      { title: 'Individual approach', text: 'No templates: the solution is built around your task.' },
      { title: 'Attention to detail', text: 'Spacing, states, transitions — everything matters.' },
      { title: 'Functionality', text: 'Beauty should never get in the way of a working site.' },
      { title: 'Modern aesthetics', text: 'A current visual language without chasing trends.' },
      { title: 'Clear logic', text: 'Visitors quickly find what they came for.' },
      { title: 'Technical quality', text: 'Clean code, speed and responsiveness.' },
    ],
    matters: [
      { title: 'Design', text: 'Form that stays in memory.' },
      { title: 'Function', text: 'Every element in its place.' },
      { title: 'Experience', text: 'How the interaction feels.' },
      { title: 'Details', text: 'They add up to the whole.' },
    ],
    visualNote: 'A place for a portrait. For now — an abstract visual.',
    cta: { heading: "Have an idea? Let's build it together.", button: 'Get in touch' },
  },
};

const contactRu = {
  heading: ['Have a project', 'in mind?'],
  sub: 'Расскажите, что хотите создать. Обсудим идею и возможные решения.',
  intro:
    'Опишите задачу в свободной форме — этого достаточно, чтобы начать разговор. Я отвечу и задам уточняющие вопросы.',
  noTelegram: 'Telegram-контакт появится здесь в ближайшее время. Пока — воспользуйтесь формой.',
};

export const CONTACT: Localized<typeof contactRu> = {
  ru: contactRu,
  en: {
    heading: ['Have a project', 'in mind?'],
    sub: "Tell me what you want to create. We'll discuss the idea and possible solutions.",
    intro:
      "Describe the task in your own words — that is enough to start the conversation. I'll reply and ask a few clarifying questions.",
    noTelegram: 'A Telegram contact will appear here soon. For now, please use the form.',
  },
};
