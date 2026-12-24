import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import useLoopSlider from '../../hooks/useLoopSlider'
import useVisible from '../../hooks/useVisible'
import './Hero.css'

const images = [
  '/images/leica/hero-exhibition-01.webp',
  '/images/leica/hero-exhibition-02.webp',
  '/images/leica/hero-exhibition-03.webp'
]
const DELAY = 5000

const Hero = () => {
  const { t } = useTranslation()
  const slides = t('hero.slides', { returnObjects: true })
  const { current, goNext, goPrev } = useLoopSlider(slides.length)
  const [isPlaying, setIsPlaying] = useState(true)
  const [heroRef, visible] = useVisible()
  const running = isPlaying && visible
  useEffect(() => {
    if (!running) return
    const timer = setInterval(goNext, DELAY)
    return () => clearInterval(timer)
  }, [running, current])
  const slide = slides[current]
  return (
    <section className="hero" ref={heroRef}>
      {images.map((img, index) => (
        <div key={img} className={index === current ? 'bg active' : 'bg'}
          style={{ backgroundImage: `url(${img})` }} />
      ))}
      <div className="inner">
        <div className="text" key={current}>
          <p className="eyebrow">{slide.eyebrow}</p>
          <h1>{slide.title[0]}<br />{slide.title[1]}</h1>
          <p>{slide.desc}</p>
        </div>
        <div className="hero-exhibition">
          <span className="hero-exhibition-title">EXHIBITION {String(current + 1).padStart(2, '0')}</span>
          <span className="hero-exhibition-desc">{slide.sideCaption}</span>
        </div>
        <div className="controls">
          <div className="progress">
            <p className="count"><strong>{String(current + 1).padStart(2, '0')}</strong><span>/ {String(slides.length).padStart(2, '0')}</span></p>
            <div className="bar">
              <span key={`${current}-${running}`} className={running ? 'fill' : 'fill paused'} style={{ animationDuration: `${DELAY}ms` }} />
            </div>
          </div>
          <div className="buttons">
            <button type="button" onClick={goPrev} aria-label={t('common.prev')} className="prev">‹</button>
            <button type="button" onClick={goNext} aria-label={t('common.next')} className="next">›</button>
            <button type="button" onClick={() => setIsPlaying(!isPlaying)} aria-label={isPlaying ? t('common.pause') : t('common.play')} className="toggle">{isPlaying ? 'Ⅱ' : '▶'}</button>
          </div>
          <a href="#about" className="scroll">SCROLL <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  )
}
export default Hero
