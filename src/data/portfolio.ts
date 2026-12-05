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

export interface Article {
  title: LocalizedText
  url: string | null
}

export interface Publication {
  id: string
  outlet: LocalizedText
  shortName: string
  logoSrc: string
  logoShape: 'mark' | 'wordmark'
  size: 'wide' | 'compact'
  accent: Accent
  articles: Article[]
}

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

export const publications: Publication[] = [
  {
    id: 'forbes-woman',
    outlet: { ru: 'Forbes Woman', en: 'Forbes Woman' },
    shortName: 'FW',
    logoSrc: 'media-logos/forbes.svg',
    logoShape: 'mark',
    size: 'wide',
    accent: 'sky',
    articles: [
      {
        title: {
          ru: '«У всех так»: почему женщины годами терпят боль и тревожные гинекологические симптомы',
          en: '“Everyone goes through it”: Why women endure pain and worrying gynecological symptoms for years',
        },
        url: 'https://www.forbes.ru/forbes-woman/572637-u-vseh-tak-pocemu-zensiny-godami-terpat-bol-i-trevoznye-ginekologiceskie-simptomy',
      },
      {
        title: {
          ru: 'Трекер женского здоровья и поддержка матерей: какие продукты создают фемтех-проекты',
          en: 'Women’s health tracking and support for mothers: What femtech ventures are building',
        },
        url: 'https://www.forbes.ru/forbes-woman/554970-treker-zenskogo-zdorov-a-i-podderzka-materej-kakie-produkty-sozdaut-femteh-proekty',
      },
    ],
  },
  {
    id: 'techno-yandex',
    outlet: { ru: 'ТЕХНО: Яндекс про технологии', en: 'TECHNO: Yandex on Technology' },
    shortName: 'ТХ',
    logoSrc: 'media-logos/techno.jpg',
    logoShape: 'mark',
    size: 'compact',
    accent: 'acid',
    articles: [
      {
        title: {
          ru: 'Как связаны Библия и машинный перевод',
          en: 'What the Bible has to do with machine translation',
        },
        url: 'https://t.me/techno_yandex/4003',
      },
      {
        title: {
          ru: 'Технологическая сингулярность близко',
          en: 'The technological singularity is near',
        },
        url: 'https://t.me/techno_yandex/3947',
      },
      {
        title: {
          ru: 'USB из воздуха: как (не) появился универсальный беспроводной интерфейс',
          en: 'USB out of thin air: How a universal wireless interface (almost) came to be',
        },
        url: 'https://t.me/techno_yandex/4172',
      },
      {
        title: {
          ru: 'ИИ поднимается по карьерной лестнице',
          en: 'AI climbs the career ladder',
        },
        url: 'https://t.me/techno_yandex/4006',
      },
      {
        title: {
          ru: 'Как развивались рекомендательные сервисы',
          en: 'How recommendation services have evolved',
        },
        url: 'https://t.me/techno_yandex/4102',
      },
    ],
  },
  {
    id: 'femtech-force',
    outlet: { ru: 'Femtech Force', en: 'Femtech Force' },
    shortName: 'FF',
    logoSrc: 'media-logos/femtech-force.jpg',
    logoShape: 'mark',
    size: 'compact',
    accent: 'rose',
    articles: [
      {
        title: {
          ru: 'Цикл как инструмент продуктивности: когда забота о себе становится работой',
          en: 'The menstrual cycle as a productivity tool: When self-care becomes work',
        },
        url: 'https://t.me/femtechforce/3860',
      },
      {
        title: {
          ru: 'Какие фемтех-продукты попали в список инноваций TIME',
          en: 'Which femtech products made TIME’s best inventions list?',
        },
        url: 'https://t.me/femtechforce/3809',
      },
      {
        title: {
          ru: 'Для чего женскому организму жировая ткань',
          en: 'Why women’s bodies need fat tissue',
        },
        url: 'https://t.me/femtechforce/3761',
      },
      {
        title: {
          ru: 'Алопеция у женщин: как наука ищет решение',
          en: 'Hair loss in women: How scientists are looking for solutions',
        },
        url: 'https://t.me/femtechforce/3675',
      },
      {
        title: {
          ru: 'Как отказ от экспериментов на животных может навредить здоровью женщин',
          en: 'How moving away from animal testing could harm women’s health',
        },
        url: 'https://t.me/femtechforce/3643',
      },
      {
        title: {
          ru: 'Карта носимых технологий для женского здоровья',
          en: 'A map of wearable technology for women’s health',
        },
        url: 'https://t.me/femtechforce/3476',
      },
      {
        title: {
          ru: 'Какой будет жизнь женщины через 10 лет?',
          en: 'What will women’s lives look like in 10 years?',
        },
        url: 'https://t.me/femtechforce/3178',
      },
      {
        title: {
          ru: 'Матка на чипе: как ученые воссоздали начало беременности',
          en: 'Uterus on a chip: How scientists recreated the early stages of pregnancy',
        },
        url: 'https://t.me/femtechforce/3126',
      },
      {
        title: {
          ru: 'Как фемтех-стартап помогает незрячим женщинам самостоятельно отслеживать цикл',
          en: 'How a femtech startup helps blind women track their cycles independently',
        },
        url: 'https://t.me/femtechforce/2974',
      },
      {
        title: {
          ru: 'Почему тестостерон для женщин — «серая зона»',
          en: 'Why testosterone for women is a gray area',
        },
        url: 'https://t.me/femtechforce/2928',
      },
      {
        title: {
          ru: 'Работает ли cycle syncing',
          en: 'Does cycle syncing work?',
        },
        url: 'https://t.me/femtechforce/2909',
      },
      {
        title: {
          ru: 'Фемтех-изобретения в списке TIME',
          en: 'Femtech inventions on TIME’s list',
        },
        url: 'https://t.me/femtechforce/2895',
      },
      {
        title: {
          ru: 'Красота без жертв: как студентка изобрела безопасный «крабик»',
          en: 'Beauty without compromise: How a student invented a safer claw clip',
        },
        url: 'https://t.me/femtechforce/2782',
      },
      {
        title: {
          ru: 'Реально ли создать беременных роботов',
          en: 'Is it possible to build a pregnant robot?',
        },
        url: 'https://t.me/femtechforce/2737',
      },
      {
        title: {
          ru: 'Человеческие яйцеклетки защищены от возрастных мутаций в митохондриях',
          en: 'Human eggs are protected against age-related mitochondrial mutations',
        },
        url: 'https://t.me/femtechforce/2658',
      },
      {
        title: {
          ru: 'Микропластик проникает в женский организм',
          en: 'Microplastics are making their way into women’s bodies',
        },
        url: 'https://t.me/femtechforce/2593',
      },
      {
        title: {
          ru: 'Загрязнение воздуха и беременность: какие риски и как их снизить с помощью технологий',
          en: 'Air pollution and pregnancy: The risks and how technology can help reduce them',
        },
        url: 'https://t.me/femtechforce/2450',
      },
      {
        title: {
          ru: 'Женщины тратят на здравоохранение на $8,8 млрд больше, чем мужчины',
          en: 'Women spend $8.8 billion more on health care than men',
        },
        url: 'https://t.me/femtechforce/2330',
      },
      {
        title: {
          ru: 'Искусственный интеллект в родительстве',
          en: 'Artificial intelligence in parenting',
        },
        url: 'https://t.me/femtechforce/2284',
      },
      {
        title: {
          ru: 'Femtech Force Jam — конференция о технологиях для женского здоровья',
          en: 'Femtech Force Jam: A conference on technology for women’s health',
        },
        url: 'https://femtechforcejam.com/',
      },
    ],
  },
  {
    id: 'hi-tech-mail',
    outlet: { ru: 'Hi-Tech Mail', en: 'Hi-Tech Mail' },
    shortName: 'HT',
    logoSrc: 'media-logos/hi-tech-mail.svg',
    logoShape: 'wordmark',
    size: 'wide',
    accent: 'lilac',
    articles: [
      {
        title: {
          ru: 'AI-тренер',
          en: 'AI trainer',
        },
        url: 'https://hi-tech.mail.ru/review/124396-ai-trener/',
      },
      {
        title: {
          ru: 'Промт-инженер',
          en: 'Prompt engineer',
        },
        url: 'https://hi-tech.mail.ru/review/123790-prompt-engineer/',
      },
      {
        title: {
          ru: 'AI-разработчик',
          en: 'AI developer',
        },
        url: 'https://hi-tech.mail.ru/review/123211-ai-razrabotchik/',
      },
      {
        title: {
          ru: 'ML-инженер',
          en: 'Machine learning engineer',
        },
        url: 'https://hi-tech.mail.ru/review/124173-ml-engineer/',
      },
      {
        title: {
          ru: '11 лучших приложений для умного дома в 2024 году',
          en: 'The 11 best smart home apps of 2024',
        },
        url: 'https://hi-tech.mail.ru/review/111220-luchshiye-prilozheniya-dlya-umnogo-doma/',
      },
      {
        title: {
          ru: '15 лучших умных лампочек в 2024 году',
          en: 'The 15 best smart light bulbs of 2024',
        },
        url: 'https://hi-tech.mail.ru/review/111719-luchshie-umnye-lampochki/',
      },
      {
        title: {
          ru: '16 лучших систем «умный дом» в 2024 году',
          en: 'The 16 best smart home systems of 2024',
        },
        url: 'https://hi-tech.mail.ru/review/111673-luchshie-sistemy-umnogo-doma/',
      },
      {
        title: {
          ru: 'Топ-7 лучших голосовых помощников в 2024 году',
          en: 'The 7 best voice assistants of 2024',
        },
        url: 'https://hi-tech.mail.ru/review/111214-luchshie-golosovye-pomoshchniki/',
      },
      {
        title: {
          ru: 'Топ-10 лучших умных камер видеонаблюдения в 2024 году',
          en: 'The 10 best smart security cameras of 2024',
        },
        url: 'https://hi-tech.mail.ru/review/111059-luchshie-umnye-kamery-videonablyudeniya/',
      },
      {
        title: {
          ru: 'Что такое нейросеть простыми словами',
          en: 'What is a neural network? A plain-language guide',
        },
        url: 'https://hi-tech.mail.ru/review/63074-chto-takoe-nejroset/',
      },
      {
        title: {
          ru: 'Как рисуют нейросети: лучшие примеры сгенерированных изображений',
          en: 'How neural networks create art: The best examples of AI-generated images',
        },
        url: 'https://hi-tech.mail.ru/review/109795-kak-risuyut-neyroseti/',
      },
      {
        title: {
          ru: '10 лучших нейросетей для написания текстов в 2024 году',
          en: 'The 10 best AI writing tools of 2024',
        },
        url: 'https://hi-tech.mail.ru/review/108991-luchshiye-neyroseti-dlya-napisaniya-tekstov/',
      },
      {
        title: {
          ru: 'Доксинг: что это такое и как от него защититься',
          en: 'Doxxing: What it is and how to protect yourself',
        },
        url: 'https://hi-tech.mail.ru/review/104107-ostorozhno-doksing/',
      },
      {
        title: {
          ru: 'Что делать, если звонят и сбрасывают с разных номеров',
          en: 'What to do when callers from different numbers keep hanging up',
        },
        url: 'https://hi-tech.mail.ru/review/45600-zvonyat-i-sbrasyvayut-kak-izbavitsya-ot-telefonnyh-spamerov/',
      },
      {
        title: {
          ru: 'Как найти скрытую камеру: 5 проверенных способов',
          en: 'How to spot a hidden camera: Five tried-and-tested methods',
        },
        url: 'https://hi-tech.mail.ru/review/40235-kak-najti-skrytye-kamery-v-otelyah-i-semnyh-kvartirah/',
      },
      {
        title: {
          ru: 'Что такое голограмма, где используется и какой у нее принцип работы',
          en: 'What is a hologram, how does it work, and where is it used?',
        },
        url: 'https://hi-tech.mail.ru/review/63212-hologram/',
      },
      {
        title: {
          ru: 'Год в космосе: самая долгая миссия на МКС',
          en: 'A year in space: The longest mission aboard the ISS',
        },
        url: 'https://hi-tech.mail.ru/review/62792-god-v-kosmose-na-mks/',
      },
      {
        title: {
          ru: 'Какая температура на Марсе',
          en: 'What’s the temperature on Mars?',
        },
        url: 'https://hi-tech.mail.ru/review/62885-kakaya-temperatura-na-marse/',
      },
      {
        title: {
          ru: 'Есть ли жизнь на Марсе',
          en: 'Is there life on Mars?',
        },
        url: 'https://hi-tech.mail.ru/review/100352-est-li-zhizn-na-Marse/',
      },
      {
        title: {
          ru: 'Starlink: как работает спутниковый интернет от Илона Маска и кому он нужен',
          en: 'Starlink: How Elon Musk’s satellite internet works and who needs it',
        },
        url: 'https://hi-tech.mail.ru/review/100519-starlink/',
      },
      {
        title: {
          ru: 'Что такое черная дыра и как она выглядит',
          en: 'What is a black hole and what does it look like?',
        },
        url: 'https://hi-tech.mail.ru/review/100742-chernaya-dyra/',
      },
      {
        title: {
          ru: 'Какая температура в космосе',
          en: 'What is the temperature in space?',
        },
        url: 'https://hi-tech.mail.ru/review/101015-temperatura-v-kosmose/',
      },
      {
        title: {
          ru: 'Первый человек в открытом космосе: Алексей Леонов',
          en: 'Alexei Leonov: The first person to walk in space',
        },
        url: 'https://hi-tech.mail.ru/news/53312-leonov_pervuy_v_kosmose/',
      },
      {
        title: {
          ru: 'Как и зачем собаки Белка и Стрелка были отправлены в космос',
          en: 'How and why the dogs Belka and Strelka were sent into space',
        },
        url: 'https://hi-tech.mail.ru/review/101308-belka-strelka-v-kosmose/',
      },
      {
        title: {
          ru: 'Робот да Винчи: как работает робот-хирург и какие операции может проводить',
          en: 'The da Vinci surgical robot: How it works and what procedures it can perform',
        },
        url: 'https://hi-tech.mail.ru/review/100035-da-vinci-robot/',
      },
      {
        title: {
          ru: 'Кто такие гуманоиды',
          en: 'What are humanoids?',
        },
        url: 'https://hi-tech.mail.ru/review/63049-kto-takie-gumanoidy/',
      },
      {
        title: {
          ru: 'Что такое аэронавтика',
          en: 'What is aeronautics?',
        },
        url: 'https://hi-tech.mail.ru/review/100893-chto-takoe-aeronavtika/',
      },
      {
        title: {
          ru: 'Что такое реактивный двигатель и где он используется',
          en: 'What is a jet engine and where is it used?',
        },
        url: 'https://hi-tech.mail.ru/review/100772-reaktivnyj-dvigatel/',
      },
      {
        title: {
          ru: 'Что такое летательный аппарат: объясняем простыми словами',
          en: 'What is an aircraft? A plain-language guide',
        },
        url: 'https://hi-tech.mail.ru/review/101770-chto-takoe-letatelnyj-apparat/#anchor169140019151715109',
      },
    ],
  },
  {
    id: 'hightech-plus',
    outlet: { ru: 'Хайтек+', en: 'Hightech+' },
    shortName: 'Х+',
    logoSrc: 'media-logos/hightech-plus.png',
    logoShape: 'wordmark',
    size: 'wide',
    accent: 'coral',
    articles: [
      {
        title: {
          ru: 'Новости',
          en: 'News',
        },
        url: 'https://yandex.ru/search/?text=site%3Ahightech.plus+%D0%95%D0%BA%D0%B0%D1%82%D0%B5%D1%80%D0%B8%D0%BD%D0%B0+%D0%A8%D0%B5%D0%BC%D1%8F%D0%BA%D0%B8%D0%BD%D1%81%D0%BA%D0%B0%D1%8F&lr=213',
      },
    ],
  },
  {
    id: 'knife',
    outlet: { ru: 'Нож', en: 'Nozh' },
    shortName: 'НЖ',
    logoSrc: 'media-logos/knife.png',
    logoShape: 'mark',
    size: 'compact',
    accent: 'peach',
    articles: [
      {
        title: {
          ru: '«Спилить дерево должно быть дорого». Как вырастить лес в городе, какие реформы нужны в структурах, отвечающих за озеленение, и чем тут могут помочь неравнодушные горожане',
          en: '“Cutting down a tree should be expensive”: How to grow an urban forest, reform city greening, and get residents involved',
        },
        url: 'https://knife.media/urban-trees/',
      },
    ],
  },
  {
    id: 'paperpaper',
    outlet: { ru: 'Бумага', en: 'Bumaga' },
    shortName: 'БМ',
    logoSrc: 'media-logos/paperpaper.svg',
    logoShape: 'wordmark',
    size: 'compact',
    accent: 'mint',
    articles: [
      {
        title: {
          ru: 'Болгарин Делян Балев — о дисциплинированности русских, плюсах петербургской погоды и пробежках в парке 300-летия',
          en: 'Bulgarian Delyan Balev on Russian discipline, the perks of St. Petersburg weather, and running in the city’s 300th Anniversary Park',
        },
        url: 'https://paperpaper.io/bolgarin-delyan-balev-o-discipliniro/',
      },
      {
        title: {
          ru: 'Куда поехать на «Ласточке» из Петербурга? 12 направлений — от пещер в Саблине до Рюрикова городища в Великом Новгороде',
          en: '12 Lastochka train trips from St. Petersburg, from the Sablino caves to Rurik’s Hillfort in Veliky Novgorod',
        },
        url: 'https://paperpaper.io/kuda-poehat-na-lastochke-iz-peterbu/',
      },
    ],
  },
  {
    id: 'tnf',
    outlet: { ru: 'TNF', en: 'TNF' },
    shortName: 'TNF',
    logoSrc: 'media-logos/tnf.png',
    logoShape: 'mark',
    size: 'wide',
    accent: 'amber',
    articles: [
      {
        title: {
          ru: 'ИИ может вдвое сократить расходы нефтегазовых компаний на разведку и разработку, но реальность пока другая',
          en: 'AI could halve oil and gas exploration and development costs, but the industry isn’t there yet',
        },
        url: 'https://telegra.ph/II-mozhet-vdvoe-sokratit-rashody-neftegazovyh-kompanij-na-razvedku-i-razrabotku-no-realnost-poka-drugaya-08-30',
      },
      {
        title: {
          ru: 'Когда должен произойти переход нефтегазовых компаний на отечественную систему стандартизации и оценки соответствия',
          en: 'When should oil and gas companies adopt a domestic system for standards and conformity assessment?',
        },
        url: 'https://t.me/oilgasforum_TNF/382',
      },
      {
        title: {
          ru: 'Технологии разведки и добычи газа',
          en: 'Gas exploration and production technologies',
        },
        url: 'https://t.me/oilgasforum_TNF/422',
      },
      {
        title: {
          ru: 'Кибербезопасность в нефтегазовой отрасли',
          en: 'Cybersecurity in the oil and gas industry',
        },
        url: 'https://t.me/oilgasforum_TNF/387',
      },
      {
        title: {
          ru: 'Что ждет рынок публичного капитала в России и в мире?',
          en: 'What’s next for public capital markets in Russia and worldwide?',
        },
        url: 'https://t.me/oilgasforum_TNF/399',
      },
    ],
  },
]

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
