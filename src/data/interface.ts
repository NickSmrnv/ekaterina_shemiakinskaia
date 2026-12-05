export const messages = {
  ru: {
    description: 'Портфолио Екатерины Шемякинской — научного журналиста и коммуникатора. Тексты о науке, образовании, FemTech, IT, технологиях и здоровье.',
    skip: 'Перейти к содержимому',
    navigation: 'Основная навигация',
    language: 'Язык сайта',
    getInTouch: 'Связаться',
    backToTop: 'Наверх',
    publications: {
      eyebrow: 'Выборка работ',
      title: 'Публикации',
      selectedMedia: 'Избранные медиа',
      outletCount: (count: number) => {
        const form = new Intl.PluralRules('ru').select(count)
        const label = { one: 'издание', few: 'издания', many: 'изданий', other: 'издания' }
        return `${count} ${label[form as keyof typeof label]}`
      },
      openHint: 'Откройте карточку',
      expand: 'Открыть публикации',
      collapse: 'Свернуть',
      expandLabel: 'Открыть список публикаций',
      collapseLabel: 'Свернуть список публикаций',
      articleList: (outlet: string) => `Материалы в издании ${outlet}`,
      articlePending: 'Ссылка на материал скоро появится',
      topics: ['наука', 'здоровье', 'технологии', 'сообщество'],
    },
    conference: {
      title: 'Спецпроект',
      eyebrow: 'Специальный проект',
      open: 'Открыть сайт спецпроекта',
      responsibilities: 'Что я делала',
    },
    education: {
      eyebrow: 'Бэкграунд',
      title: 'Образование',
      degree: 'Направление',
    },
    contact: {
      eyebrow: 'Начать разговор',
      pending: 'Контакт скоро появится',
      copyEmail: (email: string) => `Скопировать email ${email}`,
      copied: 'Email скопирован',
      copyFailed: 'Не удалось скопировать email',
    },
    expertise: {
      eyebrow: 'Направления',
      title: 'Темы материалов',
    },
  },
  en: {
    description: 'The portfolio of science journalist and communicator Ekaterina Shemiakinskaia, featuring work on science, education, femtech, IT, technology, and health.',
    skip: 'Skip to content',
    navigation: 'Main navigation',
    language: 'Site language',
    getInTouch: 'Contact',
    backToTop: 'Back to top',
    publications: {
      eyebrow: 'Selected work',
      title: 'Publications',
      selectedMedia: 'Selected media',
      outletCount: (count: number) => `${count} ${count === 1 ? 'outlet' : 'outlets'}`,
      openHint: 'Open a card',
      expand: 'View articles',
      collapse: 'Collapse',
      expandLabel: 'Show articles',
      collapseLabel: 'Hide articles',
      articleList: (outlet: string) => `Articles from ${outlet}`,
      articlePending: 'Article link coming soon',
      topics: ['science', 'health', 'technology', 'community'],
    },
    conference: {
      title: 'Special project',
      eyebrow: 'Special project',
      open: 'Visit the project website',
      responsibilities: 'My role',
    },
    education: {
      eyebrow: 'Background',
      title: 'Education',
      degree: 'Field of study',
    },
    contact: {
      eyebrow: 'Start a conversation',
      pending: 'Contact details coming soon',
      copyEmail: (email: string) => `Copy email address ${email}`,
      copied: 'Email address copied',
      copyFailed: 'Could not copy the email address',
    },
    expertise: {
      eyebrow: 'Expertise',
      title: 'Topics I cover',
    },
  },
}
