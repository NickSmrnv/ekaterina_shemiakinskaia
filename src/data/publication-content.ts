import type { Language, LocalizedText } from '../language'
import type { Accent } from './portfolio'

export const publicationsFile = 'src/data/publications.json'

export const publicationAccents = {
  blue: { label: 'Синий', color: '#2659f4' },
  coral: { label: 'Коралловый', color: '#ff765f' },
  acid: { label: 'Лайм', color: '#c8f04b' },
  mint: { label: 'Мятный', color: '#b9e5d2' },
  lilac: { label: 'Сиреневый', color: '#c9b8ff' },
  paper: { label: 'Бумажный', color: '#f5f4ee' },
  sky: { label: 'Голубой', color: '#9fc5ff' },
  peach: { label: 'Персиковый', color: '#ffc59d' },
  rose: { label: 'Розовый', color: '#f5b8d0' },
  amber: { label: 'Янтарный', color: '#f2c969' },
} satisfies Record<Accent, { label: string; color: string }>

export const maxPublicationLogoLength = 64_000

export const articleDisplayModes = ['show', 'title', 'hidden'] as const
export type ArticleDisplay = typeof articleDisplayModes[number]

export interface Article {
  id: string
  title: LocalizedText
  url: string | null
  display?: Partial<Record<Language, ArticleDisplay>>
}

export interface Publication {
  id: string
  outlet: LocalizedText
  shortName: string
  logoSrc: string | null
  logoShape: 'mark' | 'wordmark'
  accent: Accent
  accentColor?: string
  hidden: boolean
  hiddenInRussian?: boolean
  hiddenInEnglish?: boolean
  articles: Article[]
}

export function isPublicationVisible(publication: Publication, language: Language) {
  const hiddenInLanguage = language === 'ru' ? publication.hiddenInRussian : publication.hiddenInEnglish
  return !publication.hidden && !hiddenInLanguage
}

export function getArticleDisplay(article: Article, language: Language): ArticleDisplay {
  return article.display?.[language] ?? 'show'
}

export function isArticleUrl(value: string) {
  return /^https?:\/\//i.test(value) && URL.canParse(value)
}

export function getPublicationLogoUrl(source: string) {
  return source.startsWith('data:') ? source : `${import.meta.env.BASE_URL}${source}`
}

function isPublicationLogo(value: unknown) {
  return typeof value === 'string' && (
    /^media-logos\/[\w.-]+\.(?:svg|png|jpe?g|webp)$/i.test(value) ||
    (value.length <= maxPublicationLogoLength && /^data:image\/(?:webp|png);base64,[A-Za-z0-9+/]+={0,2}$/.test(value))
  )
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isLocalizedText(value: unknown): value is LocalizedText {
  return isRecord(value) && typeof value.ru === 'string' && value.ru.trim() !== '' &&
    typeof value.en === 'string'
}

function hasUniqueIds(items: { id: string }[]) {
  return new Set(items.map(({ id }) => id)).size === items.length
}

function isId(value: unknown): value is string {
  return typeof value === 'string' && /^[a-z0-9][a-z0-9-]*$/.test(value)
}

function isArticleDisplay(value: unknown) {
  return value === undefined || articleDisplayModes.some((mode) => mode === value)
}

function isArticle(value: unknown): value is Article {
  return isRecord(value) && isId(value.id) && isLocalizedText(value.title) &&
    (value.url === null || (typeof value.url === 'string' && isArticleUrl(value.url))) &&
    (value.display === undefined || (isRecord(value.display) && !Array.isArray(value.display) &&
      isArticleDisplay(value.display.ru) && isArticleDisplay(value.display.en)))
}

function isPublication(value: unknown): value is Publication {
  return isRecord(value) && isId(value.id) && isLocalizedText(value.outlet) &&
    typeof value.shortName === 'string' &&
    (value.logoSrc === null || isPublicationLogo(value.logoSrc)) &&
    (value.logoShape === 'mark' || value.logoShape === 'wordmark') &&
    typeof value.accent === 'string' && Object.hasOwn(publicationAccents, value.accent) &&
    (value.accentColor === undefined || (typeof value.accentColor === 'string' && /^#[\da-f]{6}$/i.test(value.accentColor))) &&
    typeof value.hidden === 'boolean' &&
    (value.hiddenInRussian === undefined || typeof value.hiddenInRussian === 'boolean') &&
    (value.hiddenInEnglish === undefined || typeof value.hiddenInEnglish === 'boolean') &&
    Array.isArray(value.articles) && value.articles.every(isArticle) && hasUniqueIds(value.articles)
}

export function readPublications(source: string): Publication[] {
  const data: unknown = JSON.parse(source)
  if (!Array.isArray(data) || !data.every(isPublication) || !hasUniqueIds(data)) {
    throw new Error('В файле публикаций есть некорректные данные.')
  }
  return data
}
