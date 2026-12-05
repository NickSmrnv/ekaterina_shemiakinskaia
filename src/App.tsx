import { LazyMotion, domAnimation } from 'framer-motion'
import { useEffect, useState } from 'react'
import { BackToTop } from './components/BackToTop'
import { Conference } from './components/Conference'
import { Contact } from './components/Contact'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Publications } from './components/Publications'
import { messages } from './data/interface'
import { hero } from './data/portfolio'
import { getPageLanguage, saveLanguage, updateLanguageUrl, type Language } from './language'

export default function App() {
  const [language, setLanguage] = useState(getPageLanguage)
  const copy = messages[language]

  useEffect(() => {
    updateLanguageUrl(getPageLanguage(), 'replace')

    const anchor = window.location.hash.slice(1)
    if (anchor && window.scrollY === 0) {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'instant' })
    }

    const handlePopState = () => setLanguage(getPageLanguage())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language
    document.title = `${hero.nameLines[language].join(' ')} — ${hero.role[language].toLowerCase()}`
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.description)
  }, [language, copy.description])

  const changeLanguage = (nextLanguage: Language) => {
    updateLanguageUrl(nextLanguage, 'push')
    saveLanguage(nextLanguage)
    setLanguage(nextLanguage)
  }

  return (
    <LazyMotion features={domAnimation} strict={false}>
      <a className="skip-link" href="#main-content">
        {copy.skip}
      </a>
      <Header language={language} onLanguageChange={changeLanguage} />
      <main id="main-content">
        <Hero language={language} />
        <Publications language={language} />
        <Conference language={language} />
        <Education language={language} />
        <Contact language={language} />
      </main>
      <Footer language={language} />
      <BackToTop language={language} />
    </LazyMotion>
  )
}
