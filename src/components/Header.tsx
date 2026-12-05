import { useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { messages } from '../data/interface'
import type { Language, LanguageProps } from '../language'
import { ArrowUpRight } from './icons'

const navigation = [
  { section: 'publications', href: '#publications' },
  { section: 'conference', href: '#conference' },
  { section: 'education', href: '#education' },
] as const

const languageOptions = [
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
] as const

interface HeaderProps extends LanguageProps {
  onLanguageChange: (language: Language) => void
}

export function Header({ language, onLanguageChange }: HeaderProps) {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)
  const copy = messages[language]

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 32)
  })

  return (
    <motion.header
      className="site-header"
      data-scrolled={isScrolled}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="site-header__nav" aria-label={copy.navigation}>
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {copy[item.section].title}
          </a>
        ))}
      </nav>
      <div className="site-header__actions">
        <div className="language-switch" role="group" aria-label={copy.language} data-language={language}>
          {languageOptions.map(({ code, label }) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={label}
              aria-pressed={language === code}
              onClick={() => onLanguageChange(code)}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>
        <a className="site-header__contact" href="#contact">
          {copy.getInTouch}
          <ArrowUpRight className="site-header__contact-icon" />
        </a>
      </div>
    </motion.header>
  )
}
