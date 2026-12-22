export const social = [
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/petrachuk',
    icon: 'simple-icons:github',
  },
  {
    id: 'stackoverflow',
    label: 'Stack Overflow',
    url: 'https://stackoverflow.com/users/8646614/alex-petrachuk',
    icon: 'simple-icons:stackoverflow',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/petrachuk/',
    icon: 'simple-icons:linkedin',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    url: 'https://t.me/petrachuk_official',
    icon: 'simple-icons:telegram',
  },
] as const;

// Not part of `social`: Seo.astro publishes `social` as JSON-LD `sameAs`.
export const contactEmail = 'alex@petrachuk.com';

export const resumeUrl = 'https://hh.ru/resume/d9aa2ebdff00f176270039ed1f586f66723135';
export const projectsCatalogUrl = 'https://petrachuk.dev/';
