
import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useLoopSlider from '../../hooks/useLoopSlider'
import useInView from '../../hooks/useInView'
import './Sustainability.css'

const slides = [
  { img: '/images/leica/sustainability-01.webp' },
  { img: '/images/leica/sustainability-02.webp' },
  { img: '/images/leica/sustainability-03.webp' },
  { img: '/images/leica/sustainability-04.webp' },
  { img: '/images/leica/sustainability-05.webp' },
  { img: '/images/leica/sustainability-06.webp' }
]

const track = [...slides, ...slides]
const DELAY = 4000

const Sustainability = () => {
  const { current, setCurrent, goNext, goPrev, getOffset } =
    useLoopSlider(track.length)

  const [isPlaying, setIsPlaying] = useState(true)
  const { t } = useTranslation()
  const titles = t('sustain.items', { returnObjects: true })
  const [sliderRef, inView] = useInView(0.4)

  const goTo = (index) => {
    const other = index + slides.length

    const near =
      Math.abs(getOffset(index)) <= Math.abs(getOffset(other))
        ? index
        : other

    setCurrent(near)
  }

  useEffect(() => {
    if (!isPlaying || !inView) return

    const timer = setInterval(goPrev, DELAY)

    return () => clearInterval(timer)
  }, [isPlaying, inView, current])

  return (
    <section className="section sustain" id="sustain">
      <div className="inner">
        <SectionTitle
          eyebrow="SUSTAINABILITY"
          title={t('sustain.title')}
        />

        <div className="slider" ref={sliderRef}>
          <ul className="slides">
            {track.map((slide, index) => {
              const offset = getOffset(index)
              const isCenter = offset === 0
              const title = titles[index % slides.length]

              return (
                <li
                  key={index}
                  className={isCenter ? 'active' : ''}
                  style={{
                    transform: `translate(
                      calc(${offset} * var(--slide-w)),
                      ${isCenter ? '0px' : 'var(--slide-y)'}
                    )`,
                    transition:
                      Math.abs(offset) > 2 ? 'none' : undefined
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

          <div className="nav-wrap">
            <button
              type="button"
              className="nav prev"
              onClick={goPrev}
              aria-label={t('common.prev')}
            >
              ←
            </button>

            <button
              type="button"
              className="nav next"
              onClick={goNext}
              aria-label={t('common.next')}
            >
              →
            </button>

            <div className="pagenation">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={
                    index === current % slides.length
                      ? 'dot active'
                      : 'dot'
                  }
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={t('sustain.goTo', {
                    num: index + 1
                  })}
                />
              ))}

              <button
                type="button"
                className="pause"
                aria-label={
                  isPlaying
                    ? t('common.pause')
                    : t('common.play')
                }
                onClick={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? '❚❚' : '▶'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Sustainability
