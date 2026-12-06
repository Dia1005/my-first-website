export interface ProcessStage {
  index: string;
  title: string;
  titleRu: string;
  /** Short line used on the home page */
  summary: string;
  items: string[];
}

export const PROCESS: ProcessStage[] = [
  {
    index: '01',
    title: 'Discovery',
    titleRu: 'Знакомство',
    summary: 'Знакомство с проектом и определение задачи.',
    items: ['Обсуждение задачи', 'Определение целей', 'Анализ потребностей', 'Сбор исходных материалов'],
  },
  {
    index: '02',
    title: 'Research & Structure',
    titleRu: 'Структура',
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
    titleRu: 'Дизайн',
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
    titleRu: 'Разработка',
    summary: 'Программная реализация.',
    items: ['Реализация дизайна', 'Разработка функциональности', 'Интеграции', 'Адаптивная вёрстка'],
  },
  {
    index: '05',
    title: 'Testing',
    titleRu: 'Тестирование',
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
    titleRu: 'Запуск',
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
export const PROCESS_PREVIEW = [
  { index: '01', title: 'Discovery', text: 'Знакомство с проектом и определение задачи.' },
  { index: '02', title: 'Structure', text: 'Разработка логики и структуры сайта.' },
  { index: '03', title: 'Design', text: 'Создание визуальной концепции и интерфейса.' },
  { index: '04', title: 'Development', text: 'Программная реализация.' },
  { index: '05', title: 'Launch', text: 'Проверка и запуск.' },
];
