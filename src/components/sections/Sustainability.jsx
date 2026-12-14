import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import './Sustainability.css'

const slides = [
  { img: '/images/leica/sustainability-01.webp' },
  { img: '/images/leica/sustainability-02.webp' },
  { img: '/images/leica/sustainability-03.webp' },
  { img: '/images/leica/sustainability-04.webp' },
  { img: '/images/leica/sustainability-05.webp' },
  { img: '/images/leica/sustainability-06.webp' },
]

const track = [...slides, ...slides]
const SLIDE_W = 675
const DELAY = 4000

const getOffset = (index, current) => {
  const n = track.length
  let offset = (index - current + n) % n
  if (offset > n / 2) offset -= n
  return offset
}

const Sustainability = () => {
  const { t } = useTranslation()
  const titles = t('sustain.items', { returnObjects: true })
  const [current, setCurrent] = useState(1)
  const [isPlaying, setIsPlaying] = useState(true)

  const goNext = () => setCurrent(prev => (prev + 1) % track.length)
  const goPrev = () => setCurrent(prev => (prev - 1 + track.length) % track.length)

  const goTo = (index) => {
    const other = index + slides.length
    const near = Math.abs(getOffset(index, current)) <= Math.abs(getOffset(other, current))
      ? index : other
    setCurrent(near)
  }

  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(goNext, DELAY)
    return () => clearInterval(timer)
  }, [isPlaying, current])

  return (
    <section className="section sustain" id="sustain">
      <div className="inner">
        <SectionTitle eyebrow="SUSTAINABILITY" title={t('sustain.title')} />

        <div className="slider">
          <ul className="slides">
            {track.map((slide, index) => {
              const offset = getOffset(index, current)
              const isCenter = offset === 0
              const title = titles[index % slides.length]

              return (
                <li
                  key={index}
                  className={isCenter ? 'active' : ''}
                  style={{
                    transform: `translate(${offset * SLIDE_W}px, ${isCenter ? 0 : 80}px)`,
                    transition: Math.abs(offset) > 2 ? 'none' : undefined
                  }}
                >
                  <img src={slide.img} alt={title} />
                  <div className="label">
                    <span className="arrow">↗</span>
                    <strong>{title}</strong>
                  </div>
                </li>
              )
            })}
          </ul>

          <button type="button" className="nav prev" onClick={goPrev}
            aria-label={t('common.prev')}>←</button>
          <button type="button" className="nav next" onClick={goNext}
            aria-label={t('common.next')}>→</button>

          <div className="pagenation">
            {slides.map((_, index) => (
              <button
                key={index}
                className={index === current % slides.length ? 'dot active' : 'dot'}
                type="button"
                onClick={() => goTo(index)}
                aria-label={t('sustain.goTo', { num: index + 1 })}
              />
            ))}
            <button
              type="button"
              className="pause"
              aria-label={isPlaying ? t('common.pause') : t('common.play')}
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? '❚❚' : '▶'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Sustainability
