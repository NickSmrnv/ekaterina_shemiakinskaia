import { useEffect, useState } from 'react'
import {
  getArticleDisplay,
  isArticleUrl,
  isPublicationVisible,
  type Article,
  type ArticleDisplay,
  type Publication,
} from '../data/publication-content'
import type { Language, LocalizedText } from '../language'
import { ArticleDisplayControl } from './ArticleDisplayControl'
import { DeleteConfirmation } from './DeleteConfirmation'
import { deploymentUrl, loadPublications, publish, type Snapshot } from './github'

interface PublicationEditorProps {
  initialSnapshot: Snapshot
  token: string
  onSignOut: () => void
}

const siteVersions = [
  { language: 'ru', label: 'Русская версия' },
  { language: 'en', label: 'Английская версия' },
] as const

type Deletion = { kind: 'card' | 'article'; id: string; name: string }

function changeCardVisibility(card: Publication, language: Language, visible: boolean): Publication {
  const showRussian = language === 'ru' ? visible : isPublicationVisible(card, 'ru')
  const showEnglish = language === 'en' ? visible : isPublicationVisible(card, 'en')

  return {
    ...card,
    hidden: !showRussian && !showEnglish,
    hiddenInRussian: !showRussian && showEnglish ? true : undefined,
    hiddenInEnglish: !showEnglish && showRussian ? true : undefined,
  }
}

function changeArticleDisplay(article: Article, language: Language, mode: ArticleDisplay) {
  const display = { ...article.display, [language]: mode === 'show' ? undefined : mode }
  return display.ru || display.en ? display : undefined
}

function move<T>(items: T[], index: number, step: -1 | 1) {
  const next = index + step
  if (index < 0 || next < 0 || next >= items.length) return items
  const reordered = [...items]
  const [item] = reordered.splice(index, 1)
  reordered.splice(next, 0, item)
  return reordered
}

function OrderButtons({ label, index, length, onMove }: {
  label: string
  index: number
  length: number
  onMove: (step: -1 | 1) => void
}) {
  return (
    <div className="admin-order">
      <button type="button" className="admin-button admin-button--icon" title={`${label} выше`}
        aria-label={`${label} выше`} disabled={index === 0} onClick={() => onMove(-1)}>↑</button>
      <button type="button" className="admin-button admin-button--icon" title={`${label} ниже`}
        aria-label={`${label} ниже`} disabled={index === length - 1} onClick={() => onMove(1)}>↓</button>
    </div>
  )
}

function TextFields({ id, label, value, multiline, onChange }: {
  id: string
  label: string
  value: LocalizedText
  multiline?: boolean
  onChange: (value: LocalizedText) => void
}) {
  const Field = multiline ? 'textarea' : 'input'

  return (
    <div className="admin-fields">
      <label className="admin-field">
        <span>{label} на русском</span>
        <Field id={id} rows={multiline ? 2 : undefined} lang="ru" value={value.ru}
          onChange={(event) => onChange({ ...value, ru: event.target.value })} />
      </label>
      <label className="admin-field">
        <span>{label} на английском <small>необязательно</small></span>
        <Field rows={multiline ? 2 : undefined} lang="en" value={value.en} placeholder="Как в русской версии"
          onChange={(event) => onChange({ ...value, en: event.target.value })} />
      </label>
    </div>
  )
}

interface InvalidField {
  publicationId: string
  articleId?: string
  fieldId: string
  message: string
}

function findInvalidField(publications: Publication[]): InvalidField | undefined {
  for (const { id, outlet, articles } of publications) {
    if (!outlet.ru.trim()) {
      return { publicationId: id, fieldId: `${id}-name`, message: 'Укажите название карточки на русском.' }
    }
    for (const article of articles) {
      if (!article.title.ru.trim()) {
        return { publicationId: id, articleId: article.id, fieldId: `${article.id}-title`, message: 'Укажите заголовок статьи на русском.' }
      }
      if (article.url?.trim() && !isArticleUrl(article.url.trim())) {
        return { publicationId: id, articleId: article.id, fieldId: `${article.id}-url`, message: 'Укажите полный адрес статьи с https:// или http://.' }
      }
    }
  }
}

function trimText({ ru, en }: LocalizedText): LocalizedText {
  return { ru: ru.trim(), en: en.trim() }
}

function cleanDraft(draft: Publication[]) {
  return draft.map((publication) => ({
    ...publication,
    outlet: trimText(publication.outlet),
    articles: publication.articles.map((article) => ({
      ...article,
      title: trimText(article.title),
      url: article.url?.trim() || null,
    })),
  }))
}

export function PublicationEditor({ initialSnapshot, token, onSignOut }: PublicationEditorProps) {
  const [latest, setLatest] = useState(initialSnapshot)
  const [draft, setDraft] = useState(initialSnapshot.publications)
  const [selectedId, setSelectedId] = useState<string | undefined>(draft[0]?.id)
  const [openArticleId, setOpenArticleId] = useState<string>()
  const [deletion, setDeletion] = useState<Deletion>()
  const [operation, setOperation] = useState<'publishing' | 'loading'>()
  const [status, setStatus] = useState<'published' | 'loaded'>()
  const [error, setError] = useState('')
  const dirty = JSON.stringify(draft) !== JSON.stringify(latest.publications)
  const selectedIndex = draft.findIndex(({ id }) => id === selectedId)
  const selected = draft[selectedIndex]

  useEffect(() => {
    if (!dirty) return
    const confirmUnload = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', confirmUnload)
    return () => window.removeEventListener('beforeunload', confirmUnload)
  }, [dirty])

  function edit(update: (current: Publication[]) => Publication[]) {
    setDraft(update)
    setStatus(undefined)
    setError('')
  }

  function select(id?: string) {
    setSelectedId(id)
    setOpenArticleId(undefined)
  }

  function updateCard(update: (card: Publication) => Publication) {
    edit((cards) => cards.map((card) => card.id === selectedId ? update(card) : card))
  }

  function updateArticles(update: (articles: Article[]) => Article[]) {
    updateCard((card) => ({ ...card, articles: update(card.articles) }))
  }

  function updateArticle(id: string, change: Partial<Article>) {
    updateArticles((articles) => articles.map((article) => article.id === id ? { ...article, ...change } : article))
  }

  function focusField(id: string) {
    window.requestAnimationFrame(() => document.getElementById(id)?.focus())
  }

  function addCard() {
    const id = `publication-${crypto.randomUUID()}`
    edit((cards) => [...cards, {
      id,
      outlet: { ru: '', en: '' },
      shortName: '',
      logoSrc: null,
      logoShape: 'mark',
      accent: 'paper',
      hidden: false,
      articles: [],
    }])
    select(id)
    focusField(`${id}-name`)
  }

  function addArticle() {
    const id = `article-${crypto.randomUUID()}`
    updateArticles((articles) => [...articles, { id, title: { ru: '', en: '' }, url: null }])
    setOpenArticleId(id)
    focusField(`${id}-title`)
  }

  function confirmDeletion() {
    if (!deletion || !selected) return
    setDeletion(undefined)

    if (deletion.kind === 'card') {
      const next = draft[selectedIndex + 1] ?? draft[selectedIndex - 1]
      edit((cards) => cards.filter(({ id }) => id !== deletion.id))
      select(next?.id)
      focusField(next ? 'card-heading' : 'add-card')
      return
    }

    const articleIndex = selected.articles.findIndex(({ id }) => id === deletion.id)
    const next = selected.articles[articleIndex + 1] ?? selected.articles[articleIndex - 1]
    updateArticles((articles) => articles.filter(({ id }) => id !== deletion.id))
    setOpenArticleId(undefined)
    focusField(next ? `${next.id}-edit` : 'add-article')
  }

  async function handlePublish() {
    if (operation || !dirty) return
    const invalid = findInvalidField(draft)
    if (invalid) {
      setSelectedId(invalid.publicationId)
      setOpenArticleId(invalid.articleId)
      setError(invalid.message)
      focusField(invalid.fieldId)
      return
    }

    setOperation('publishing')
    setError('')
    setStatus(undefined)
    try {
      const saved = await publish(token, latest.sha, cleanDraft(draft))
      setDraft(saved.publications)
      setLatest(saved)
      setStatus('published')
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Не удалось опубликовать изменения.')
    } finally {
      setOperation(undefined)
    }
  }

  function allowDiscard() {
    return !dirty || window.confirm('Сбросить неопубликованные изменения?')
  }

  async function handleReload() {
    if (operation || !allowDiscard()) return
    setOperation('loading')
    setError('')
    setStatus(undefined)
    try {
      const snapshot = await loadPublications(token)
      setLatest(snapshot)
      setDraft(snapshot.publications)
      select(snapshot.publications.find(({ id }) => id === selectedId)?.id ?? snapshot.publications[0]?.id)
      setStatus('loaded')
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Не удалось загрузить актуальную версию.')
    } finally {
      setOperation(undefined)
    }
  }

  return (
    <div className="admin-editor">
      <div className="admin-toolbar admin-surface">
        <div className="admin-toolbar-copy">
          <p role="status">
            {status === 'published' ? <>Изменения сохранены в GitHub. <a href={deploymentUrl} target="_blank" rel="noreferrer">Статус деплоя ↗</a></>
              : status === 'loaded' ? 'Загружена актуальная версия.'
              : dirty ? 'Есть неопубликованные изменения.' : 'Все изменения сохранены.'}
          </p>
          {error && <p className="admin-error" role="alert">{error}</p>}
        </div>
        <div className="admin-actions">
          <button type="button" className="admin-button" disabled={Boolean(operation)} onClick={handleReload}>
            {operation === 'loading' ? 'Загрузка…' : 'Обновить с GitHub'}
          </button>
          <button type="button" className="admin-button" disabled={Boolean(operation)} onClick={() => {
            if (allowDiscard()) onSignOut()
          }}>Выйти</button>
          <button type="button" className="admin-button admin-button--primary"
            disabled={!dirty || Boolean(operation)} onClick={handlePublish}>
            {operation === 'publishing' ? 'Сохранение…' : 'Опубликовать'}
          </button>
        </div>
      </div>

      <fieldset className="admin-workspace" disabled={Boolean(operation)} aria-label="Редактор публикаций">
        <section className="admin-surface admin-cards" aria-labelledby="cards-heading">
          <div className="admin-section-heading">
            <h2 id="cards-heading">Карточки</h2>
            <button id="add-card" type="button" className="admin-button admin-add-card"
              aria-label="Добавить карточку" title="Добавить карточку" onClick={addCard}>
              <span className="admin-add-card-icon" aria-hidden="true">+</span>
              <span className="admin-add-card-label">Добавить карточку</span>
            </button>
          </div>
          <ol className="admin-card-list">
            {draft.map((card) => {
              const { id, outlet, articles } = card
              const showRussian = isPublicationVisible(card, 'ru')
              const showEnglish = isPublicationVisible(card, 'en')
              const languageTag = showRussian === showEnglish ? null : showRussian ? 'RU' : 'EN'

              return (
                <li key={id}>
                  <button type="button" className="admin-card-choice"
                    aria-current={id === selectedId ? 'true' : undefined} onClick={() => {
                      select(id)
                      if (window.matchMedia('(max-width: 720px)').matches) focusField('card-heading')
                    }}>
                    <span className="admin-card-choice-title">
                      <span>{outlet.ru.trim() || 'Новая карточка'}</span>
                      {languageTag && (
                        <abbr className="admin-card-tag" title={showRussian ? 'Только русская версия' : 'Только английская версия'}>
                          {languageTag}
                        </abbr>
                      )}
                      {!showRussian && !showEnglish && <span className="admin-card-tag admin-card-tag--hidden">Скрыта</span>}
                    </span>
                    <small>Статей · {articles.length}</small>
                  </button>
                </li>
              )
            })}
          </ol>
          {draft.length === 0 && <p className="admin-note">Карточек пока нет.</p>}
        </section>

        {selected && (
          <section className="admin-surface admin-detail" aria-labelledby="card-heading">
            <div className="admin-section-heading">
              <h2 id="card-heading" tabIndex={-1}>{selected.outlet.ru.trim() || 'Новая карточка'}</h2>
              <OrderButtons label="Карточку" index={selectedIndex} length={draft.length}
                onMove={(step) => edit((cards) => move(cards, selectedIndex, step))} />
            </div>

            <TextFields id={`${selected.id}-name`} label="Название" value={selected.outlet}
              onChange={(outlet) => updateCard((card) => ({ ...card, outlet }))} />
            <div className="admin-card-settings">
              <fieldset className="admin-visibility-fields">
                <legend>Показывать карточку на сайте</legend>
                <div className="admin-visibility-options">
                  {siteVersions.map(({ language, label }) => (
                    <label key={language} className="admin-visibility">
                      <input type="checkbox" checked={isPublicationVisible(selected, language)}
                        onChange={(event) => {
                          const { checked } = event.target
                          updateCard((card) => changeCardVisibility(card, language, checked))
                        }} />
                      {label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button type="button" className="admin-button admin-button--danger"
                onClick={(event) => {
                  event.currentTarget.focus()
                  setDeletion({ kind: 'card', id: selected.id, name: selected.outlet.ru.trim() || 'Новая карточка' })
                }}>Удалить карточку</button>
            </div>

            <div className="admin-articles">
              <div className="admin-section-heading">
                <h3>Статьи</h3>
                <button id="add-article" type="button" className="admin-button" onClick={addArticle}>+ Добавить статью</button>
              </div>
              {selected.articles.length === 0 && <p className="admin-note">В карточке пока нет статей.</p>}
              <ol className="admin-article-list">
                {selected.articles.map((article, index, articles) => {
                  const open = article.id === openArticleId
                  const panelId = `${article.id}-fields`
                  return (
                    <li key={article.id} className="admin-article">
                      <div className="admin-article-heading">
                        <button id={`${article.id}-edit`} type="button" className="admin-article-toggle"
                          aria-expanded={open} aria-controls={panelId}
                          onClick={() => setOpenArticleId(open ? undefined : article.id)}>
                          <span className="admin-article-position" aria-hidden="true">{index + 1}</span>
                          <span>{article.title.ru.trim() || 'Новая статья'}</span>
                          <span className="admin-article-indicator" aria-hidden="true">{open ? '−' : '+'}</span>
                        </button>
                        <OrderButtons label={`Статью ${index + 1}`} index={index} length={articles.length}
                          onMove={(step) => updateArticles((items) => move(items, index, step))} />
                      </div>
                      <div className="admin-article-form" id={panelId} hidden={!open}>
                        <TextFields id={`${article.id}-title`} label="Заголовок" value={article.title} multiline
                          onChange={(title) => updateArticle(article.id, { title })} />
                        <label className="admin-field">
                          Ссылка на статью <small>необязательно</small>
                          <input id={`${article.id}-url`} type="url" inputMode="url" placeholder="https://"
                            value={article.url ?? ''} onChange={(event) => updateArticle(article.id, { url: event.target.value })} />
                        </label>
                        <fieldset className="admin-visibility-fields">
                          <legend>Показ статьи на сайте</legend>
                          <div className="admin-fields">
                            {open && siteVersions.map(({ language, label }) => (
                              <ArticleDisplayControl key={language} label={label}
                                value={getArticleDisplay(article, language)}
                                onChange={(mode) => updateArticle(article.id, {
                                  display: changeArticleDisplay(article, language, mode),
                                })} />
                            ))}
                          </div>
                        </fieldset>
                        <div className="admin-actions">
                          {article.url && <button type="button" className="admin-button"
                            onClick={() => {
                              updateArticle(article.id, { url: null })
                              focusField(`${article.id}-url`)
                            }}>Убрать ссылку</button>}
                          <button type="button" className="admin-button admin-button--danger"
                            onClick={(event) => {
                              event.currentTarget.focus()
                              setDeletion({ kind: 'article', id: article.id, name: article.title.ru.trim() || 'Новая статья' })
                            }}>Удалить статью</button>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
          </section>
        )}
      </fieldset>
      {deletion && <DeleteConfirmation kind={deletion.kind} name={deletion.name}
        onCancel={() => setDeletion(undefined)} onConfirm={confirmDeletion} />}
    </div>
  )
}
