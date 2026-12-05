import { messages } from '../data/interface'
import { hero } from '../data/portfolio'
import type { LanguageProps } from '../language'

export function Footer({ language }: LanguageProps) {
  return (
    <footer className="footer">
      <div className="section-shell footer__inner">
        <p>{hero.nameLines[language].join(' ')}</p>
        <a href="#top" className="footer__top">
          {messages[language].backToTop} <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
