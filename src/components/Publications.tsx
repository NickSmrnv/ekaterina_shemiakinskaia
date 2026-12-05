import { Fragment, useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  animate,
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionStyle,
} from 'framer-motion'
import publicationContent from '../data/publications.json'
import { getArticleDisplay, getPublicationLogoUrl, isPublicationVisible, type Publication } from '../data/publication-content'
import { messages } from '../data/interface'
import type { Language, LanguageProps } from '../language'
import { ArrowUpRight } from './icons'
import { SectionHeading } from './SectionHeading'

const publications = publicationContent as Publication[]
const publicationsByLanguage = {
  ru: getVisiblePublications('ru'),
  en: getVisiblePublications('en'),
}

function getVisiblePublications(language: Language): Publication[] {
  return publications.filter((publication) => isPublicationVisible(publication, language))
    .map((publication) => ({
      ...publication,
      articles: publication.articles.flatMap((article) => {
        const display = getArticleDisplay(article, language)
        if (display === 'hidden') return []
        return [display === 'title' ? { ...article, url: null } : article]
      }),
    }))
}

function getPublicationSize(articleCount: number) {
  if (articleCount >= 10) return 'large'
  if (articleCount >= 3) return 'medium'
  return 'small'
}

interface PublicationCardProps extends LanguageProps {
  item: Publication
  index: number
  expanded: boolean
  subdued: boolean
  onToggle: (id: string) => void
  onScrollToCard: (id: string, node: HTMLDivElement, expanded: boolean) => void
}

function PublicationCard({
  item,
  index,
  language,
  expanded,
  subdued,
  onToggle,
  onScrollToCard,
}: PublicationCardProps) {
  const copy = messages[language].publications
  const outlet = item.outlet[language] || item.outlet.ru
  const initials = item.shortName || outlet.trim().split(/\s+/).slice(0, 3)
    .map((word) => Array.from(word)[0]).join('').toLocaleUpperCase(language)
  const reduceMotion = useReducedMotion()
  const slotRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const previousExpandedRef = useRef(expanded)
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 190, damping: 24 })
  const rotateY = useSpring(rawRotateY, { stiffness: 190, damping: 24 })
  const panelId = `${item.id}-articles`
  const titleId = `${item.id}-title`
  const toggleLabelId = `${item.id}-toggle-label`
  const cardStyle: MotionStyle & { '--accent'?: string } = {
    '--accent': item.accentColor,
    rotateX,
    rotateY,
    transformPerspective: 1200,
  }

  const resetTilt = useCallback(() => {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }, [rawRotateX, rawRotateY])

  useEffect(() => {
    const wasExpanded = previousExpandedRef.current
    previousExpandedRef.current = expanded

    if (!expanded && !wasExpanded) return

    if (expanded) resetTilt()

    const scrollFrame = window.requestAnimationFrame(() => {
      const node = slotRef.current
      if (node) onScrollToCard(item.id, node, expanded)
    })

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      onToggle(item.id)
      window.requestAnimationFrame(() => toggleRef.current?.focus({ preventScroll: true }))
    }

    if (expanded) document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(scrollFrame)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [expanded, item.id, onScrollToCard, onToggle, resetTilt])

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (expanded || reduceMotion || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    rawRotateX.set(y * -7)
    rawRotateY.set(x * 7)
  }

  return (
    <motion.div
      ref={slotRef}
      className="publication-card-slot"
      data-size={getPublicationSize(item.articles.length)}
      data-expanded={expanded}
      layout={reduceMotion ? false : true}
      animate={{ opacity: subdued ? 0.46 : 1, scale: subdued ? 0.985 : 1 }}
      transition={{
        layout: reduceMotion
          ? { duration: 0 }
          : { type: 'spring', stiffness: 170, damping: 25, mass: 0.9 },
        opacity: { duration: reduceMotion ? 0 : 0.24 },
        scale: { duration: reduceMotion ? 0 : 0.24 },
      }}
    >
      <motion.article
        className="publication-card"
        data-accent={item.accentColor ? 'custom' : item.accent}
        data-expanded={expanded}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onBlur={resetTilt}
        style={cardStyle}
        initial={reduceMotion ? false : { opacity: 0, y: 72, rotateZ: index % 2 ? 1.2 : -1.2 }}
        whileInView={{ opacity: 1, y: 0, rotateZ: 0 }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.75, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      >
        {item.articles.length > 0 && (
          <button
            ref={toggleRef}
            type="button"
            className="publication-card__toggle"
            aria-expanded={expanded}
            aria-controls={expanded ? panelId : undefined}
            aria-labelledby={`${titleId} ${toggleLabelId}`}
            onClick={() => onToggle(item.id)}
          >
            <span id={toggleLabelId} className="sr-only">
              {expanded ? copy.collapseLabel : copy.expandLabel}
            </span>
            <span className="publication-card__toggle-content" aria-hidden="true">
              {expanded ? copy.collapse : copy.expand}
              <span>{expanded ? '×' : '+'}</span>
            </span>
          </button>
        )}

        <motion.div
          className="publication-card__top"
          layout={reduceMotion ? false : 'position'}
          transition={{ layout: { type: 'spring', stiffness: 190, damping: 28 } }}
        >
          <span className="publication-card__index">{String(index + 1).padStart(2, '0')}</span>
          <span className="publication-card__logo" data-shape={item.logoShape} aria-hidden="true">
            {item.logoSrc
              ? <img src={getPublicationLogoUrl(item.logoSrc)} alt="" />
              : <span className="publication-card__initials">{initials}</span>}
          </span>
        </motion.div>

        <motion.div
          className="publication-card__body"
          layout={reduceMotion ? false : 'position'}
          transition={{ layout: { type: 'spring', stiffness: 170, damping: 26 } }}
        >
          <motion.h3 id={titleId} layout={reduceMotion ? false : 'position'}>
            {outlet}
          </motion.h3>
        </motion.div>

        {item.articles.length > 0 && <AnimatePresence initial={false} mode="popLayout">
          {expanded && (
            <motion.div
              id={panelId}
              className="publication-card__expanded"
              role="region"
              aria-labelledby={titleId}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                reduceMotion
                  ? undefined
                  : { opacity: 0, y: 14, transition: { duration: 0.18, delay: 0 } }
              }
              transition={{ duration: reduceMotion ? 0 : 0.4, delay: reduceMotion ? 0 : 0.1 }}
            >
              <ol className="publication-card__articles" aria-label={copy.articleList(outlet)}>
                {item.articles.map((article, articleIndex) => {
                  const content = (
                    <>
                      <span className="publication-card__article-index">
                        {String(articleIndex + 1).padStart(2, '0')}
                      </span>
                      <span>{article.title[language] || article.title.ru}</span>
                    </>
                  )

                  return (
                    <li key={article.id}>
                      {article.url ? (
                        <a href={article.url} target="_blank" rel="noreferrer noopener">
                          {content}
                          <ArrowUpRight />
                        </a>
                      ) : <div className="publication-card__article-title">{content}</div>}
                    </li>
                  )
                })}
              </ol>
            </motion.div>
          )}
        </AnimatePresence>}
      </motion.article>
    </motion.div>
  )
}

export function Publications({ language }: LanguageProps) {
  const copy = messages[language].publications
  const visiblePublications = publicationsByLanguage[language]
  const reduceMotion = useReducedMotion()
  const activePublicationRef = useRef<string | null>(null)
  const collapseTargetRef = useRef<string | null>(null)
  const scrollAnimationRef = useRef<ReturnType<typeof animate> | null>(null)
  const [activePublicationId, setActivePublicationId] = useState<string | null>(null)
  const visibleActiveId = visiblePublications.find(
    ({ id, articles }) => id === activePublicationId && articles.length > 0,
  )?.id

  const stopScroll = useCallback(() => {
    scrollAnimationRef.current?.stop()
    scrollAnimationRef.current = null
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    window.addEventListener('wheel', stopScroll, { passive: true, signal })
    window.addEventListener('pointerdown', stopScroll, { passive: true, signal })
    window.addEventListener('keydown', stopScroll, { signal })
    return () => {
      controller.abort()
      stopScroll()
    }
  }, [stopScroll])

  const handleToggle = useCallback((id: string) => {
    const nextId = activePublicationRef.current === id ? null : id

    stopScroll()
    collapseTargetRef.current = nextId === null ? id : null
    activePublicationRef.current = nextId
    setActivePublicationId(nextId)
  }, [stopScroll])

  const handleScrollToCard = useCallback(
    (id: string, node: HTMLDivElement, expanded: boolean) => {
      const targetId = expanded ? activePublicationRef.current : collapseTargetRef.current
      const grid = node.offsetParent
      if (targetId !== id || !grid) return

      collapseTargetRef.current = null
      stopScroll()

      const start = window.scrollY
      const root = document.documentElement
      const padding = expanded ? 0 : parseFloat(getComputedStyle(root).scrollPaddingTop) || 0
      // The slot's layout offset is independent of its expanding or collapsing transform.
      const target = grid.getBoundingClientRect().top + start + node.offsetTop - padding
      const end = Math.max(0, Math.min(target, root.scrollHeight - window.innerHeight))

      if (reduceMotion || Math.abs(start - end) < 1) {
        window.scrollTo({ top: end, behavior: 'instant' })
        return
      }

      scrollAnimationRef.current = animate(start, end, {
        duration: 0.24,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (top) => window.scrollTo({ top, behavior: 'instant' }),
      })
    },
    [reduceMotion, stopScroll],
  )

  return (
    <>
      <section
        className="publications"
        id="publications"
        aria-labelledby="publications-title"
      >
        <div className="section-shell">
          <SectionHeading
            id="publications-title"
            index="01"
            eyebrow={copy.eyebrow}
            title={copy.title}
          />
          {visiblePublications.length === 0 ? <p>{copy.empty}</p> : (
            <div className="publications__legend" aria-hidden="true">
              <span>{copy.selectedMedia}</span>
              <span>{copy.outletCount(visiblePublications.length)}</span>
              {visiblePublications.some(({ articles }) => articles.length > 0) && <span>{copy.openHint}</span>}
            </div>
          )}
          {visiblePublications.length > 0 && <LayoutGroup id="publications-grid">
            <div className="publications__grid">
              {visiblePublications.map((publication, index) => (
                <PublicationCard
                  key={publication.id}
                  item={publication}
                  index={index}
                  language={language}
                  expanded={visibleActiveId === publication.id}
                  subdued={Boolean(visibleActiveId && visibleActiveId !== publication.id)}
                  onToggle={handleToggle}
                  onScrollToCard={handleScrollToCard}
                />
              ))}
            </div>
          </LayoutGroup>}
        </div>
      </section>

      <div className="publications__ticker" aria-hidden="true">
        <div>
          {Array.from({ length: 3 }, (_, index) => (
            <span key={index}>
              {copy.topics.map((topic) => (
                <Fragment key={topic}>
                  {topic} <b>×</b>{' '}
                </Fragment>
              ))}
            </span>
          ))}
        </div>
      </div>
    </>
  )
}
