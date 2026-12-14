import React, { useEffect, useState } from 'react'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'
import './Header.css'

const menuIds = ['about', 'exhibitions', 'sustain', 'projects', 'contact', 'news']

const Header = () => {
  const { t, i18n } = useTranslation()
  const menus = t('header.menus', { returnObjects: true })
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeMenu, setActiveMenu] = useState(null)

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

  const changeLang = (lang) => {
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

        <div className="lang">
          <select
            value={i18n.language}
            onChange={(e) => changeLang(e.target.value)}
            aria-label="언어 선택"
          >
            <option value="ko">KOR</option>
            <option value="en">ENG</option>
            <option value="ja">JPN</option>
          </select>
        </div>
      </div>
    </header>
  )
}

export default Header
