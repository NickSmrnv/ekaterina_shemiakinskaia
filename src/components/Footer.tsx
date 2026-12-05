import { hero } from '../data/portfolio'
import type { LanguageProps } from '../language'

export function Footer({ language }: LanguageProps) {
  return (
    <footer className="footer">
      <div className="section-shell footer__inner">
        <p>{hero.nameLines[language].join(' ')} · 2027</p>
      </div>
    </footer>
  )
}
