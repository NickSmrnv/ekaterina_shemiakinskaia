import { useEffect, useState } from 'react'
import { messages } from '../data/interface'
import type { LanguageProps } from '../language'
import { ArrowUpRight } from './icons'

export function BackToTop({ language }: LanguageProps) {
  const [visible, setVisible] = useState(false)
  const label = messages[language].backToTop

  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) return

    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting))
    observer.observe(hero)
    return () => observer.disconnect()
  }, [])

  const scrollToTop = () => {
    if (window.location.hash !== '#top') window.history.pushState(null, '', '#top')

    document.getElementById('hero-title')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0 })
  }

  return (
    <button
      type="button"
      className="back-to-top"
      aria-label={label}
      data-visible={visible}
      onClick={scrollToTop}
    >
      <span>{label}</span>
      <ArrowUpRight />
    </button>
  )
}
