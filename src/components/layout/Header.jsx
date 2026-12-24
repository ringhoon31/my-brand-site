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
  const [isOpen, setIsOpen] = useState(false)
  const langRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.querySelector('.hero')
      const line = hero ? hero.offsetHeight - 110 : 110
      setIsScrolled(window.scrollY > line)
      const headerHeight = document.querySelector('.header')?.offsetHeight || 110
      let active = null
      for (const id of menuIds) {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= headerHeight + 24) active = id
      }
      if (window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) active = 'news'
      setActiveMenu(active)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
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

  // 1-study 10번 실습: 모바일 메뉴를 열 때 스크롤 잠금,
  // ESC로 닫기, 데스크톱 너비 복귀 시 자동 닫기
  useEffect(() => {
    if (!isOpen) return

    const html = document.documentElement
    html.classList.add('menu-open')

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 1024) setIsOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      html.classList.remove('menu-open')
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [isOpen])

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

  const closeMenu = (id) => {
    setActiveMenu(id)
    setIsOpen(false)
  }

  return (
    <>
      <header className={isScrolled ? 'header scrolled' : 'header'}>
        <div className="inner">
          <h1><Logo /></h1>
          <nav>
            <ul className="gnb">
              {menus.map((menu, index) => (
                <li key={menuIds[index]}>
                  <a
                    href={`#${menuIds[index]}`}
                    className={activeMenu === menuIds[index] ? 'active' : ''}
                    aria-current={activeMenu === menuIds[index] ? 'location' : undefined}
                    onClick={() => setActiveMenu(menuIds[index])}
                  >
                    {menu}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* 기존 라이카 언어 선택 디자인과 세 언어 유지 */}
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

          {/* 1024px 이하: 실습의 햄버거 버튼 */}
          <button
            type="button"
            className={isOpen ? 'menu-btn open' : 'menu-btn'}
            aria-label={isOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setLangOpen(false)
              setIsOpen((prev) => !prev)
            }}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* 오늘 배운 모바일 전체 화면 내비게이션 */}
      <div
        id="mobile-navigation"
        className={isOpen ? 'm-menu open' : 'm-menu'}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <ul className="m-gnb">
          {menus.map((menu, index) => (
            <li key={menuIds[index]} style={{ '--i': index }}>
              <a href={`#${menuIds[index]}`} aria-current={activeMenu === menuIds[index] ? "location" : undefined} onClick={() => closeMenu(menuIds[index])}>
                {menu}
                <span className="arrow" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="m-bottom">
          <small>2026 LEICA GALLERY</small>
        </div>
      </div>
    </>
  )
}

export default Header
