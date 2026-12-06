/** Honest answers only: no invented timelines, prices or terms (PROJECT.md §6.4). */
import type { Localized } from '../i18n';

const faqRu = [
  {
    q: 'С чего начинается работа?',
    a: 'С разговора о задаче. Вы рассказываете о проекте, целях и аудитории — я задаю вопросы, и мы вместе определяем, что именно нужно сделать.',
  },
  {
    q: 'Можно ли создать сайт с нуля?',
    a: 'Да. Это основной формат работы: от идеи и структуры до дизайна, разработки и запуска.',
  },
  {
    q: 'Можно ли обновить существующий сайт?',
    a: 'Да. Сначала я смотрю на текущий сайт и разбираюсь, что в нём работает, а что мешает. После этого можно решить, нужен полный редизайн или точечные изменения.',
  },
  {
    q: 'Сколько времени занимает разработка?',
    a: 'Зависит от объёма и сложности проекта. Точный срок я назову после обсуждения задачи — до этого любая цифра была бы догадкой.',
  },
  {
    q: 'Можно ли работать удалённо?',
    a: 'Да. Обсуждение, согласование и передача материалов проходят онлайн.',
  },
  {
    q: 'Что необходимо подготовить перед началом?',
    a: 'Достаточно описать задачу своими словами. Если есть тексты, фотографии, логотип или примеры сайтов, которые нравятся, — они помогут, но не обязательны на старте.',
  },
];

export const FAQ: Localized<typeof faqRu> = {
  ru: faqRu,
  en: [
    {
      q: 'How does the work begin?',
      a: 'With a conversation about the task. You tell me about the project, its goals and audience — I ask questions, and together we define exactly what needs to be done.',
    },
    {
      q: 'Can you build a website from scratch?',
      a: 'Yes. That is the main way I work: from the idea and structure to design, development and launch.',
    },
    {
      q: 'Can you update an existing website?',
      a: 'Yes. First I look at the current site and work out what works and what gets in the way. Then we can decide whether it needs a full redesign or targeted changes.',
    },
    {
      q: 'How long does development take?',
      a: 'It depends on the scope and complexity of the project. I’ll name an exact timeline after we discuss the task — before that, any number would be a guess.',
    },
    {
      q: 'Can we work remotely?',
      a: 'Yes. Discussion, approvals and handing over materials all happen online.',
    },
    {
      q: 'What should I prepare before we start?',
      a: 'Describing the task in your own words is enough. Texts, photos, a logo or examples of sites you like will help, but they aren’t required at the start.',
    },
  ],
};
