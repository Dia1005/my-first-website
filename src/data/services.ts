import type { Localized } from '../i18n';

export interface Service {
  slug: string;
  index: string;
  title: string;
  /** Small line under the English title (the Russian name on the Russian site) */
  sub?: string;
  /** CTA label on /services, grammatically agreed */
  cta: string;
  short: string;
  description: string;
  solves: string[];
  includes: string[];
  /** Which glyph the card draws (see ServiceGlyph.astro) */
  glyph: 'frame' | 'code' | 'cycle' | 'launch';
}

const servicesRu: Service[] = [
  {
    slug: 'design',
    index: '01',
    title: 'Website Design',
    sub: 'Дизайн сайта',
    cta: 'Обсудить дизайн сайта',
    short: 'Создание визуальной концепции, структуры и пользовательского интерфейса.',
    description:
      'Проектирую сайт как цельную визуальную систему: от логики страниц до типографики, сетки и состояний каждого элемента.',
    solves: [
      'Сайт выглядит как у всех и не запоминается',
      'Непонятно, как выстроить структуру и подачу',
      'Нужен визуальный язык, который отражает характер бренда',
    ],
    includes: [
      'Структура и прототипы страниц',
      'Визуальная концепция',
      'Дизайн интерфейса для desktop и mobile',
      'Состояния компонентов и анимации',
    ],
    glyph: 'frame',
  },
  {
    slug: 'development',
    index: '02',
    title: 'Website Development',
    sub: 'Разработка',
    cta: 'Обсудить разработку',
    short: 'Разработка сайта с нуля с учётом дизайна, функциональности и адаптивности.',
    description:
      'Перевожу дизайн в работающий код без потери деталей. Сайт адаптируется под любые экраны и быстро загружается.',
    solves: [
      'Готовый дизайн нужно аккуратно реализовать',
      'Конструкторы не дают нужной гибкости',
      'Сайт должен работать быстро и на телефоне',
    ],
    includes: [
      'Адаптивная вёрстка',
      'Анимации и интерактивные элементы',
      'Формы и базовые интеграции — после оценки задачи',
      'Подготовка к поисковой индексации',
    ],
    glyph: 'code',
  },
  {
    slug: 'redesign',
    index: '03',
    title: 'Redesign',
    sub: 'Редизайн',
    cta: 'Обсудить редизайн',
    short: 'Обновление существующего сайта, визуального языка и пользовательского опыта.',
    description:
      'Пересобираю устаревший сайт: сохраняю то, что работает, и меняю то, что мешает впечатлению и пользователю.',
    solves: [
      'Сайт устарел визуально или технически',
      'Неудобно пользоваться с телефона',
      'Посетители не находят нужную информацию',
    ],
    includes: [
      'Анализ текущего сайта',
      'Новая структура и визуальная концепция',
      'Обновлённый интерфейс и адаптивность',
      'Перенос контента',
    ],
    glyph: 'cycle',
  },
  {
    slug: 'launch',
    index: '04',
    title: 'Launch & Optimization',
    sub: 'Запуск и оптимизация',
    cta: 'Обсудить запуск сайта',
    short: 'Подготовка сайта к запуску, проверка, оптимизация и техническая настройка.',
    description:
      'Довожу проект до публикации: проверяю, оптимизирую и настраиваю, чтобы запуск прошёл спокойно.',
    solves: [
      'Сайт готов, но непонятно, как его опубликовать',
      'Страницы загружаются медленно',
      'Нужно проверить сайт перед запуском',
    ],
    includes: [
      'Проверка страниц, форм и адаптивности',
      'Оптимизация скорости загрузки',
      'Базовая SEO-настройка',
      'Публикация и подключение домена при наличии данных',
    ],
    glyph: 'launch',
  },
];

const siteTypesRu = [
  { title: 'Landing Pages', note: 'Одна страница — одно предложение' },
  { title: 'Business Websites', note: 'Сайт для компании или бизнеса' },
  { title: 'Corporate Websites', note: 'Многостраничная структура' },
  { title: 'Portfolio Websites', note: 'Презентация работ' },
  { title: 'Personal Websites', note: 'Личный бренд и эксперт' },
  { title: 'E-commerce Websites', note: 'Каталог и продажи — после оценки задачи' },
  { title: 'Presentation Websites', note: 'Продукт, событие, запуск' },
  { title: 'Custom Websites', note: 'Нестандартные задачи' },
];

const flowRu = ['Идея', 'Структура', 'Дизайн', 'Разработка', 'Тестирование', 'Запуск'];

const servicesEn: Service[] = [
  {
    slug: 'design',
    index: '01',
    title: 'Website Design',
    cta: 'Discuss website design',
    short: 'Visual concept, structure and user interface.',
    description:
      'I design a website as one visual system: from the logic of its pages to typography, grid and the state of every element.',
    solves: [
      'The site looks like everyone else’s and is easy to forget',
      'It is unclear how to structure and present the content',
      'You need a visual language that reflects the brand’s character',
    ],
    includes: [
      'Page structure and prototypes',
      'Visual concept',
      'Interface design for desktop and mobile',
      'Component states and animation',
    ],
    glyph: 'frame',
  },
  {
    slug: 'development',
    index: '02',
    title: 'Website Development',
    cta: 'Discuss development',
    short: 'A website built from zero with design, functionality and responsiveness in mind.',
    description:
      'I turn the design into working code without losing the details. The site adapts to any screen and loads fast.',
    solves: [
      'A finished design needs a careful implementation',
      'Website builders don’t give the flexibility you need',
      'The site has to be fast, on phones too',
    ],
    includes: [
      'Responsive layout',
      'Animation and interactive elements',
      'Forms and basic integrations — after assessing the task',
      'Preparation for search indexing',
    ],
    glyph: 'code',
  },
  {
    slug: 'redesign',
    index: '03',
    title: 'Redesign',
    cta: 'Discuss a redesign',
    short: 'Renewing an existing website, its visual language and user experience.',
    description:
      'I rebuild an outdated site: keeping what works and changing what gets in the way of the impression and the user.',
    solves: [
      'The site is visually or technically outdated',
      'It is hard to use on a phone',
      'Visitors can’t find the information they need',
    ],
    includes: [
      'Review of the current site',
      'New structure and visual concept',
      'Updated interface and responsiveness',
      'Content migration',
    ],
    glyph: 'cycle',
  },
  {
    slug: 'launch',
    index: '04',
    title: 'Launch & Optimization',
    cta: 'Discuss a launch',
    short: 'Getting the site ready for launch: testing, optimization and technical setup.',
    description:
      'I take the project through to publication: testing, optimizing and configuring so the launch goes calmly.',
    solves: [
      'The site is ready, but it’s unclear how to publish it',
      'Pages load slowly',
      'The site needs checking before launch',
    ],
    includes: [
      'Checking pages, forms and responsiveness',
      'Load speed optimization',
      'Basic SEO setup',
      'Publishing and connecting a domain once the details are available',
    ],
    glyph: 'launch',
  },
];

export const SERVICES: Localized<Service[]> = { ru: servicesRu, en: servicesEn };

export const SITE_TYPES: Localized<typeof siteTypesRu> = {
  ru: siteTypesRu,
  en: [
    { title: 'Landing Pages', note: 'One page — one offer' },
    { title: 'Business Websites', note: 'A site for a company or business' },
    { title: 'Corporate Websites', note: 'Multi-page structure' },
    { title: 'Portfolio Websites', note: 'Presenting your work' },
    { title: 'Personal Websites', note: 'Personal brand and expertise' },
    { title: 'E-commerce Websites', note: 'Catalogue and sales — after assessing the task' },
    { title: 'Presentation Websites', note: 'A product, an event, a launch' },
    { title: 'Custom Websites', note: 'Non-standard tasks' },
  ],
};

export const COOPERATION_FLOW: Localized<string[]> = {
  ru: flowRu,
  en: ['Idea', 'Structure', 'Design', 'Development', 'Testing', 'Launch'],
};
