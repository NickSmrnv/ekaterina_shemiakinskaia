import type { Language, LocalizedText } from '../language'
import type { Accent } from './portfolio'

export const publicationsFile = 'src/data/publications.json'

const accents: readonly Accent[] = [
  'blue', 'coral', 'acid', 'mint', 'lilac', 'paper', 'sky', 'peach', 'rose', 'amber',
]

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
    (value.logoSrc === null ||
      (typeof value.logoSrc === 'string' && /^media-logos\/[\w.-]+\.(?:svg|png|jpe?g|webp)$/i.test(value.logoSrc))) &&
    (value.logoShape === 'mark' || value.logoShape === 'wordmark') &&
    accents.some((accent) => accent === value.accent) &&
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
