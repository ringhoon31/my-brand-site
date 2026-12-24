import React, { useState, useEffect, useRef } from 'react'
import './Footer.css'
import Logo from '../common/Logo'
import { useTranslation } from 'react-i18next'

const menuIds = ['about', 'exhibitions', 'about', 'sustain', 'projects', 'news', 'contact']
const Footer = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const familyRef = useRef(null)
  const { t } = useTranslation()
  const menus = t('footer.menus', { returnObjects: true })
  const familySites = t('footer.familySites', { returnObjects: true })
  useEffect(() => {
    const onScroll = () => {
      const headerH = document.querySelector('header')?.offsetHeight || 0
      const hero = document.querySelector('.hero')
      setShowTop(window.scrollY > (hero ? hero.offsetHeight - headerH : 0))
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
    if (!isOpen) return
    const outside = (e) => { if (!familyRef.current?.contains(e.target)) setIsOpen(false) }
    const escape = (e) => { if (e.key === 'Escape') { setIsOpen(false); familyRef.current?.querySelector('button')?.focus() } }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [isOpen])
  return (
    <footer className="footer">
      <div className="inner">
        <div className="top">
          <Logo />
          <div ref={familyRef} className={isOpen ? 'family open' : 'family'}>
            <button type="button" aria-expanded={isOpen} aria-controls="family-sites" onClick={() => setIsOpen(!isOpen)}>
              FAMILY SITE <span className="arrow" aria-hidden="true">⌄</span>
            </button>
            {isOpen && <ul id="family-sites">{familySites.map((site) => <li key={site}><a aria-disabled="true">{site}</a></li>)}</ul>}
          </div>
        </div>
        <ul className="fnb">{menus.map((menu, index) => <li key={index}><a href={`#${menuIds[index]}`}>{menu}</a></li>)}</ul>
        <div className="bottom">
          <address>{t('footer.address')}</address>
          <div className="policy">
            <a aria-disabled="true" className="strong">{t('footer.privacy')}</a>
            <a aria-disabled="true">{t('footer.terms')}</a>
          </div>
        </div>
        <p className="copy">{t('footer.copy')}</p>
      </div>
      <a href="#top" className={showTop ? 'top-btn show' : 'top-btn'} aria-label="맨 위로 이동" tabIndex={showTop ? 0 : -1}>
        <span className="top-btn-arrow" aria-hidden="true">↑</span><span className="top-btn-label" aria-hidden="true">TOP</span>
      </a>
    </footer>
  )
}
export default Footer
