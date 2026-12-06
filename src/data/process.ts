import type { Localized } from '../i18n';

export interface ProcessStage {
  index: string;
  title: string;
  /** Small line under the English title (the Russian name on the Russian site) */
  sub?: string;
  /** Short line used on the home page */
  summary: string;
  items: string[];
}

const processRu: ProcessStage[] = [
  {
    index: '01',
    title: 'Discovery',
    sub: 'Знакомство',
    summary: 'Знакомство с проектом и определение задачи.',
    items: ['Обсуждение задачи', 'Определение целей', 'Анализ потребностей', 'Сбор исходных материалов'],
  },
  {
    index: '02',
    title: 'Research & Structure',
    sub: 'Структура',
    summary: 'Разработка логики и структуры сайта.',
    items: [
      'Анализ проекта',
      'Проектирование структуры',
      'Определение пользовательских сценариев',
      'Подготовка контентной логики',
    ],
  },
  {
    index: '03',
    title: 'Design',
    sub: 'Дизайн',
    summary: 'Создание визуальной концепции и интерфейса.',
    items: [
      'Создание визуальной концепции',
      'Разработка интерфейса',
      'Проработка состояний компонентов',
      'Подготовка адаптивных макетов',
    ],
  },
  {
    index: '04',
    title: 'Development',
    sub: 'Разработка',
    summary: 'Программная реализация.',
    items: ['Реализация дизайна', 'Разработка функциональности', 'Интеграции', 'Адаптивная вёрстка'],
  },
  {
    index: '05',
    title: 'Testing',
    sub: 'Тестирование',
    summary: 'Проверка всего, что можно проверить.',
    items: [
      'Проверка страниц',
      'Проверка форм',
      'Проверка адаптивности',
      'Проверка производительности',
      'Исправление ошибок',
    ],
  },
  {
    index: '06',
    title: 'Launch',
    sub: 'Запуск',
    summary: 'Проверка и запуск.',
    items: [
      'Подготовка к публикации',
      'Подключение домена при наличии данных',
      'Настройка SEO',
      'Финальная проверка',
    ],
  },
];

/** Five-step preview for the home page (PROJECT.md §6.1, block 8) */
const previewRu = [
  { index: '01', title: 'Discovery', text: 'Знакомство с проектом и определение задачи.' },
  { index: '02', title: 'Structure', text: 'Разработка логики и структуры сайта.' },
  { index: '03', title: 'Design', text: 'Создание визуальной концепции и интерфейса.' },
  { index: '04', title: 'Development', text: 'Программная реализация.' },
  { index: '05', title: 'Launch', text: 'Проверка и запуск.' },
];

const processEn: ProcessStage[] = [
  {
    index: '01',
    title: 'Discovery',
    summary: 'Getting to know the project and defining the task.',
    items: ['Discussing the task', 'Setting goals', 'Understanding needs', 'Gathering source materials'],
  },
  {
    index: '02',
    title: 'Research & Structure',
    summary: 'Building the logic and structure of the site.',
    items: ['Project analysis', 'Designing the structure', 'Defining user scenarios', 'Preparing the content logic'],
  },
  {
    index: '03',
    title: 'Design',
    summary: 'Creating the visual concept and the interface.',
    items: ['Visual concept', 'Interface design', 'Component states', 'Responsive layouts'],
  },
  {
    index: '04',
    title: 'Development',
    summary: 'Building it in code.',
    items: ['Implementing the design', 'Developing functionality', 'Integrations', 'Responsive layout'],
  },
  {
    index: '05',
    title: 'Testing',
    summary: 'Checking everything that can be checked.',
    items: ['Checking pages', 'Checking forms', 'Checking responsiveness', 'Checking performance', 'Fixing bugs'],
  },
  {
    index: '06',
    title: 'Launch',
    summary: 'Final checks and launch.',
    items: ['Preparing for publication', 'Connecting a domain once the details are available', 'SEO setup', 'Final check'],
  },
];

export const PROCESS: Localized<ProcessStage[]> = { ru: processRu, en: processEn };

/** Five-step preview for the home page (PROJECT.md §6.1, block 8) */
export const PROCESS_PREVIEW: Localized<typeof previewRu> = {
  ru: previewRu,
  en: [
    { index: '01', title: 'Discovery', text: 'Getting to know the project and defining the task.' },
    { index: '02', title: 'Structure', text: 'Building the logic and structure of the site.' },
    { index: '03', title: 'Design', text: 'Creating the visual concept and the interface.' },
    { index: '04', title: 'Development', text: 'Building it in code.' },
    { index: '05', title: 'Launch', text: 'Final checks and launch.' },
  ],
};
