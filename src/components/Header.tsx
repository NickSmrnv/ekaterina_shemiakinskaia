import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion'
import { messages } from '../data/interface'
import type { Language, LanguageProps } from '../language'
import { ArrowUpRight } from './icons'

const navigation = [
  { section: 'publications', href: '#publications' },
  { section: 'conference', href: '#conference' },
  { section: 'education', href: '#education' },
] as const

const mobileHeaderQuery = '(max-width: 560px)'

interface HeaderProps extends LanguageProps {
  onLanguageChange: (language: Language) => void
}

export function Header({ language, onLanguageChange }: HeaderProps) {
  const { scrollY } = useScroll()
  const reduceMotion = useReducedMotion()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(mobileHeaderQuery).matches)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuToggleRef = useRef<HTMLButtonElement>(null)
  const copy = messages[language]
  const isEnglish = language === 'en'

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 32)
  })

  useEffect(() => {
    const media = window.matchMedia(mobileHeaderQuery)
    const handleLayoutChange = ({ matches }: MediaQueryListEvent) => {
      setIsMobile(matches)
      if (!matches) setMenuOpen(false)
    }

    media.addEventListener('change', handleLayoutChange)
    return () => media.removeEventListener('change', handleLayoutChange)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handleOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setMenuOpen(false)
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      event.stopPropagation()
      setMenuOpen(false)
      menuToggleRef.current?.focus({ preventScroll: true })
    }

    document.addEventListener('pointerdown', handleOutsidePress)
    document.addEventListener('keydown', handleEscape, true)
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePress)
      document.removeEventListener('keydown', handleEscape, true)
    }
  }, [menuOpen])

  return (
    <motion.header
      ref={headerRef}
      className="site-header"
      data-scrolled={isScrolled}
      data-menu-open={menuOpen}
      initial={reduceMotion ? false : { y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
      }}
    >
      <button
        ref={menuToggleRef}
        type="button"
        className="site-header__menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span className="site-header__menu-icon" aria-hidden="true" />
        {copy.menu}
      </button>
      <nav id="site-navigation" className="site-header__nav" aria-label={copy.navigation} inert={isMobile && !menuOpen}>
        <div className="site-header__links">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {copy[item.section].title}
            </a>
          ))}
        </div>
      </nav>
      <div className="site-header__actions">
        <button
          className="language-switch"
          type="button"
          role="switch"
          lang="en"
          aria-label="English"
          aria-checked={isEnglish}
          onClick={() => onLanguageChange(isEnglish ? 'ru' : 'en')}
        >
          <span aria-hidden="true">RU</span>
          <span aria-hidden="true">EN</span>
        </button>
        <a className="site-header__contact" href="#contact" onClick={() => setMenuOpen(false)}>
          {copy.getInTouch}
          <ArrowUpRight className="site-header__contact-icon" />
        </a>
      </div>
    </motion.header>
  )
}
