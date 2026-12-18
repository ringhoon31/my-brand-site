import React, { useState, useEffect } from 'react'
import './Footer.css'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'

// 1-study Footer와 동일한 메뉴 순서 (연혁은 독립 섹션이 없어 소개로 연결)
const menuIds = ['about', 'exhibitions', 'about', 'sustain', 'projects', 'news', 'contact']

const Footer = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const { t } = useTranslation()
  const menus = t('footer.menus', { returnObjects: true })
  const familySites = t('footer.familySites', { returnObjects: true })

  useEffect(() => {
    const header = document.querySelector('header')
    const headerH = header ? header.offsetHeight : 0

    const onScroll = () => {
      const hero = document.querySelector('.hero')
      const heroBottom = hero ? hero.offsetHeight - headerH : 0
      setShowTop(window.scrollY > heroBottom)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className='footer'>
      <div className="inner">
        <div className="top">
          <Logo />
          <div className={isOpen ? 'family open' : 'family'}>
            <button type='button' onClick={() => setIsOpen(!isOpen)}>
              FAMILY SITE <span className="arrow">⌄</span>
            </button>
            {isOpen && (
              <ul>
                {familySites.map((site) => (
                  <li key={site}>
                    <a href="#">{site}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <ul className="fnb">
          {menus.map((menu, index) => (
            <li key={index}>
              <a href={`#${menuIds[index]}`}>{menu}</a>
            </li>
          ))}
        </ul>
        <div className="bottom">
          <address>
            {t('footer.address')}
          </address>
          <div className="policy">
            <a href="#" className="strong">{t('footer.privacy')}</a>
            <a href="#">{t('footer.terms')}</a>
          </div>
        </div>
        <p className="copy">{t('footer.copy')}</p>
      </div>
      <a
        href="#top"
        onClick={scrollToTop}
        className={showTop ? 'top-btn show' : 'top-btn'}
        aria-label="맨 위로 이동"
        tabIndex={showTop ? 0 : -1}
      >
        <span className="top-btn-arrow" aria-hidden="true">↑</span>
        <span className="top-btn-label" aria-hidden="true">TOP</span>
      </a>
    </footer>
  )
}

export default Footer
