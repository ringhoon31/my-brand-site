import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Hero.css'
const images = [
  '/images/leica/hero-exhibition-01.webp',
  '/images/leica/hero-exhibition-02.png',
  '/images/leica/hero-exhibition-03.webp'
]
const DELAY = 5000

const Hero = () => {
  const { t } = useTranslation()
  const slides = t('hero.slides', { returnObjects: true })
  const [current, setCurrent] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  const goNext = () => setCurrent((prev) => (prev + 1) % slides.length)
  const goPrev = () => setCurrent((prev) => ((prev - 1 + slides.length)) % slides.length)


  useEffect(() => {
    if (!isPlaying) return

    const timer = setInterval(goNext, DELAY)

    return () => clearInterval(timer)
  }, [isPlaying, current])

  const slide = slides[current]
  return (
    <section className='hero'>
      {images.map((img, index) => (

        <div key={img}
          className={index === current ? 'bg active' : 'bg'}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}
      <div className="inner">
        <div className="text" key={current}>
          <p className="eyebrow">{slide.eyebrow}</p>
          <h1>
            {slide.title[0]}
            <br />
            {slide.title[1]}
          </h1>
          <p>{slide.desc}</p>
        </div>
        <div className="hero-exhibition">
          <span className="hero-exhibition-title">
            EXHIBITION {String(current + 1).padStart(2, '0')}
          </span>

          <span className="hero-exhibition-desc">
            {slide.sideCaption}
          </span>
        </div>

        <div className="controls">

          {/* 슬라이드 번호 + 진행바 */}
          <div className="progress">
            <p className="count">
              <strong>
                {String(current + 1).padStart(2, '0')}
              </strong>
              <span>
                / {String(slides.length).padStart(2, '0')}
              </span>
            </p>

            <div className="bar">
              <span
                key={current}
                className={isPlaying ? 'fill' : 'fill paused'}
                style={{ animationDuration: `${DELAY}ms` }}
              />
            </div>
          </div>

          {/* 이전 / 다음 / 일시정지 */}
          <div className="buttons">
            <button
              type="button"
              onClick={goPrev}
              aria-label={t('common.prev')}
              className="prev"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label={t('common.next')}
              className="next"
            >
              ›
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? t('common.pause') : t('common.play')}
              className="toggle"
            >
              {isPlaying ? 'Ⅱ' : '▶'}
            </button>
          </div>

          <div className="scroll">SCROLL ↓</div>

        </div>

      </div>
    </section>
  )
}

export default Hero