import type { LocalizedText } from '../language'
import type { Accent } from './portfolio'

export const publicationsFile = 'src/data/publications.json'

const accents: readonly Accent[] = [
  'blue', 'coral', 'acid', 'mint', 'lilac', 'paper', 'sky', 'peach', 'rose', 'amber',
]

export interface Article {
  id: string
  title: LocalizedText
  url: string | null
}

export interface Publication {
  id: string
  outlet: LocalizedText
  shortName: string
  logoSrc: string | null
  logoShape: 'mark' | 'wordmark'
  accent: Accent
  hidden: boolean
  hiddenInEnglish?: boolean
  articles: Article[]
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

function isArticle(value: unknown): value is Article {
  return isRecord(value) && isId(value.id) && isLocalizedText(value.title) &&
    (value.url === null || (typeof value.url === 'string' && isArticleUrl(value.url)))
}

function isPublication(value: unknown): value is Publication {
  return isRecord(value) && isId(value.id) && isLocalizedText(value.outlet) &&
    typeof value.shortName === 'string' &&
    (value.logoSrc === null ||
      (typeof value.logoSrc === 'string' && /^media-logos\/[\w.-]+\.(?:svg|png|jpe?g|webp)$/i.test(value.logoSrc))) &&
    (value.logoShape === 'mark' || value.logoShape === 'wordmark') &&
    accents.some((accent) => accent === value.accent) &&
    typeof value.hidden === 'boolean' &&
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
