export type Language = 'ru' | 'en'

export type LocalizedText = Record<Language, string>

export interface LanguageProps {
  language: Language
}

const languageKey = 'portfolio-language'
const basePath = import.meta.env.BASE_URL

export function getPageLanguage(): Language {
  const { pathname } = window.location
  const route = pathname.startsWith(basePath)
    ? pathname.slice(basePath.length).replace(/(?:\/index\.html|\/)$/, '')
    : ''

  return route === 'ru' || route === 'en' ? route : getSavedLanguage()
}

export function updateLanguageUrl(language: Language, mode: 'push' | 'replace') {
  const { pathname, search, hash } = window.location
  const languagePath = `${basePath}${language}/`

  if (pathname === languagePath) return

  const url = `${languagePath}${search}${hash}`

  if (mode === 'push') {
    window.history.pushState(null, '', url)
  } else {
    window.history.replaceState(window.history.state, '', url)
  }
}

function getSavedLanguage(): Language {
  try {
    return window.localStorage.getItem(languageKey) === 'en' ? 'en' : 'ru'
  } catch {
    return 'ru'
  }
}

export function saveLanguage(language: Language) {
  try {
    window.localStorage.setItem(languageKey, language)
  } catch {
    // The current selection still works when browser storage is unavailable.
  }
}
