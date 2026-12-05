import type { Language, LocalizedText } from '../language'

export type Accent =
  | 'blue'
  | 'coral'
  | 'acid'
  | 'mint'
  | 'lilac'
  | 'paper'
  | 'sky'
  | 'peach'
  | 'rose'
  | 'amber'

export interface EducationItem {
  years: string
  level: LocalizedText
  university: LocalizedText
  department: LocalizedText
  degree: LocalizedText
  accent: Accent
}

export interface ExpertiseItem {
  title: LocalizedText
  code: string
  accent: Accent
}

export interface ConferenceProject {
  name: string
  description: LocalizedText
  responsibilities: {
    title: LocalizedText
    description: LocalizedText
  }[]
  url: string
}

export const hero = {
  nameLines: {
    ru: ['Екатерина', 'Шемякинская'],
    en: ['Ekaterina', 'Shemiakinskaia'],
  } satisfies Record<Language, [string, string]>,
  role: {
    ru: 'Научный журналист и коммуникатор',
    en: 'Science journalist and communicator',
  },
  intro: {
    ru: 'Пишу о науке, образовании, фемтехе, IT и здоровье — на языке, который соединяет точность исследований и живой человеческий опыт.',
    en: 'I write about science, education, femtech, IT, and health, bringing together the precision of research and the texture of lived experience.',
  },
}

export const education: EducationItem[] = [
  {
    years: '2018–2023',
    level: { ru: 'Бакалавриат', en: 'Bachelor’s degree' },
    university: { ru: 'Санкт-Петербургский государственный университет', en: 'St. Petersburg State University' },
    department: {
      ru: 'Высшая школа журналистики и массовых коммуникаций',
      en: 'School of Journalism and Mass Communications',
    },
    degree: { ru: 'Журналист', en: 'Journalism' },
    accent: 'coral',
  },
  {
    years: '2024–2026',
    level: { ru: 'Магистратура', en: 'Master’s degree' },
    university: { ru: 'Университет ИТМО', en: 'ITMO University' },
    department: {
      ru: 'Институт международного развития и партнерства',
      en: 'Institute of International Development and Partnership',
    },
    degree: { ru: 'Научная коммуникация', en: 'Science Communication' },
    accent: 'acid',
  },
]

export const expertise: ExpertiseItem[] = [
  {
    title: { ru: 'Наука и образование', en: 'Science and education' },
    code: '01',
    accent: 'blue',
  },
  {
    title: { ru: 'Здоровье и FemTech', en: 'Health and femtech' },
    code: '02',
    accent: 'coral',
  },
  {
    title: { ru: 'IT и технологии', en: 'IT and technology' },
    code: '03',
    accent: 'acid',
  },
  {
    title: { ru: 'Научная коммуникация', en: 'Science communication' },
    code: '04',
    accent: 'mint',
  },
]

export const conferenceProject: ConferenceProject = {
  name: 'Femtech Force Jam',
  description: {
    ru: 'Femtech Force Jam — онлайн-конференция о технологиях для женского здоровья, объединяющая учёных, врачей, предпринимателей, инвесторов и медиа. В 2025 и 2026 годах я участвовала в её организации: искала и координировала спикеров, готовила контент и выстраивала коммуникацию с аудиторией.',
    en: 'Femtech Force Jam is an online conference on technology for women’s health that brings together researchers, doctors, entrepreneurs, investors, and the media. I helped organize the 2025 and 2026 editions, recruiting and coordinating speakers, producing content, and communicating with attendees.',
  },
  responsibilities: [
    {
      title: { ru: 'Спикеры и программа', en: 'Speakers and programming' },
      description: {
        ru: 'Искала релевантных экспертов, формулировала темы и собирала содержательную основу программы.',
        en: 'I identified relevant experts, developed session topics, and helped shape the program.',
      },
    },
    {
      title: { ru: 'Координация спикеров', en: 'Speaker coordination' },
      description: {
        ru: 'Вела коммуникацию от первого контакта до выступления: отвечала на вопросы, синхронизировала материалы и дедлайны.',
        en: 'I stayed in touch with speakers from the first invitation through their talks, answering questions and coordinating materials and deadlines.',
      },
    },
    {
      title: { ru: 'Контент и продвижение', en: 'Content and promotion' },
      description: {
        ru: 'Готовила анонсы и материалы о спикерах, темах и программе для продвижения спецпроекта.',
        en: 'I wrote announcements and promotional content about the speakers, topics, and program.',
      },
    },
    {
      title: { ru: 'Аудитория и эфир', en: 'Audience and livestream' },
      description: {
        ru: 'Общалась со зрителями, поддерживала диалог вокруг программы и помогала с возникающими вопросами.',
        en: 'I engaged with viewers, kept the conversation going throughout the program, and helped with questions as they came up.',
      },
    },
  ],
  url: 'https://femtechforcejam.com/',
}

export const contact = {
  text: {
    ru: 'Открыта к редакционным проектам, спецпроектам, интервью, научно-популярным материалам и коммуникационным задачам.',
    en: 'I’m open to editorial collaborations, special projects, interviews, popular science writing, and communications work.',
  },
  email: 'eekaterinashem@gmail.com',
  telegram: 'https://t.me/ekaterinashem',
}
