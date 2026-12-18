import React, { useEffect, useRef, useState } from 'react'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'
import './Header.css'

const menuIds = ['about', 'exhibitions', 'sustain', 'projects', 'contact', 'news']
const languages = [
  { value: 'ko', label: 'KOR' },
  { value: 'en', label: 'ENG' },
  { value: 'ja', label: 'JPN' }
]

const Header = () => {
  const { t, i18n } = useTranslation()
  const menus = t('header.menus', { returnObjects: true })
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector('.hero')
      const line = hero ? hero.offsetHeight - 110 : 110
      setIsScrolled(window.scrollY > line)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!langOpen) return
    const closeOnOutside = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false)
    }
    const closeOnEscape = (e) => {
      if (e.key === 'Escape') setLangOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [langOpen])

  const changeLang = (lang) => {
    setLangOpen(false)
    if (lang === i18n.language) return
    const html = document.documentElement
    html.classList.add('lang-fade')
    setTimeout(() => {
      i18n.changeLanguage(lang)
      localStorage.setItem('lang', lang)
      html.lang = lang
      html.classList.remove('lang-fade')
    }, 250)
  }

  return (
    <header className={isScrolled ? 'header scrolled' : 'header'}>
      <div className="inner">
        <h1><Logo /></h1>
        <nav>
          <ul className="gnb">
            {menus.map((menu, index) => (
              <li key={index}>
                <a
                  href={`#${menuIds[index]}`}
                  className={activeMenu === menuIds[index] ? 'active' : ''}
                  onClick={() => setActiveMenu(menuIds[index])}
                >
                  {menu}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lang" ref={langRef}>
          <button
            className="lang-trigger"
            type="button"
            aria-label="언어 선택"
            aria-expanded={langOpen}
            aria-controls="lang-options"
            onClick={() => setLangOpen((open) => !open)}
          >
            {languages.find((lang) => lang.value === i18n.language)?.label || 'KOR'}
            <span className="lang-arrow" aria-hidden="true" />
          </button>
          {langOpen && (
            <ul className="lang-options" id="lang-options" aria-label="언어 선택 목록">
              {languages.map((lang) => (
                <li key={lang.value}>
                  <button
                    type="button"
                    className={i18n.language === lang.value ? 'selected' : ''}
                    aria-current={i18n.language === lang.value ? 'true' : undefined}
                    onClick={() => changeLang(lang.value)}
                  >
                    {lang.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
