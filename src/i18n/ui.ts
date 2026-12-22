export const ui = {
  en: {
    // Written for English search intent, not translated from the RU copy.
    // "AI Engineer" is a specialization, not the title of a job.
    meta: {
      title: 'Alexei Petrachuk — AI Engineer, .NET Developer, Team Lead',
      description:
        'AI Engineer with 20+ years in software development: AI agents, LLMs, machine learning, C#/.NET, banking systems, team leadership. Projects and experience.',
      ogImageAlt: 'Alexei Petrachuk',
    },
    sidebar: {
      name: 'Alexei Petrachuk',
      role: 'AI Engineer',
      pitch:
        'I build software with AI agents and apply LLMs and machine learning. 20+ years in development: C#/.NET, banking systems, and leading teams of up to seven.',
      langSwitchLabel: 'Switch to Russian',
    },
    // `label` names the <nav> landmark itself and is never rendered visually.
    // It must not be one of the item names below: a landmark called "About"
    // announces the whole menu as the About section.
    nav: {
      label: 'Section navigation',
      about: 'About',
      approach: 'Approach',
      projects: 'Projects',
      experience: 'Experience',
    },
    approach: { heading: 'How I work with AI' },
    contact: { emailLabel: 'Email' },
    about: { photoAlt: 'Alexei Petrachuk outdoors in winter' },
    experience: { present: 'Present', viewFullResume: 'View Full Résumé' },
    projects: { seeAll: 'See all projects', seeAllSuffix: 'petrachuk.dev' },
  },
  ru: {
    // Written for Russian search intent, not translated from the EN copy.
    meta: {
      title: 'Алексей Петрачук — AI Engineer, .NET-разработчик, Team Lead',
      description:
        'AI Engineer, больше 20 лет в разработке: AI-агенты, LLM, машинное обучение, C#/.NET, банковские системы, руководство командами. Проекты, опыт и контакты.',
      ogImageAlt: 'Алексей Петрачук',
    },
    sidebar: {
      name: 'Алексей Петрачук',
      role: 'AI Engineer',
      pitch:
        'Разрабатываю ПО вместе с AI-агентами, применяю LLM и машинное обучение. Больше 20 лет в разработке: C#/.NET, банковские системы, руководство командами до 7 человек.',
      langSwitchLabel: 'Переключиться на английский',
    },
    nav: {
      label: 'Навигация по разделам',
      about: 'Обо мне',
      approach: 'Подход',
      projects: 'Проекты',
      experience: 'Опыт',
    },
    approach: { heading: 'Как я работаю с AI' },
    contact: { emailLabel: 'Написать на email' },
    about: { photoAlt: 'Алексей Петрачук на зимней прогулке' },
    experience: {
      present: 'по наст. время',
      viewFullResume: 'Посмотреть полное резюме',
    },
    projects: { seeAll: 'Все проекты', seeAllSuffix: 'petrachuk.dev' },
  },
} as const;

export type Locale = keyof typeof ui;

export function useTranslations(locale: Locale) {
  return ui[locale];
}
