import React, { useEffect, useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useLoopSlider from '../../hooks/useLoopSlider'
import useVisible from '../../hooks/useVisible'
import './Sustainability.css'


// 기존 라이카 사진 6장 및 슬라이더 디자인 유지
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
  const { current, setCurrent, goNext, goPrev, getOffset } = useLoopSlider(track.length)
  const [isPlaying, setIsPlaying] = useState(true)
  const { t } = useTranslation()
  const titles = t('sustain.items', { returnObjects: true })
  const [sliderRef, inView] = useVisible(0.4)

  const goTo = (index) => {
    const other = index + slides.length
    const near = Math.abs(getOffset(index)) <= Math.abs(getOffset(other)) ? index : other
    setCurrent(near)
  }


  const startX = useRef(null)

  const onPointerDown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    startX.current = e.clientX
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onPointerUp = (e) => {
    if (!e.isPrimary || startX.current === null) return

    const diff = e.clientX - startX.current
    startX.current = null

    if (diff < -50) goNext()
    if (diff > 50) goPrev()
  }

  const onPointerCancel = () => {
    startX.current = null
  }
  // 9번 실습: 슬라이더가 화면에 들어온 다음 자동 재생 시작
  // 강사님 브랜치의 타이머 중복은 제거하고 하나만 유지
  useEffect(() => {
    if (!isPlaying || !inView) return
    const timer = setInterval(goPrev, DELAY)
    return () => clearInterval(timer)
  }, [isPlaying, inView, current])

  return (
    <section className="section sustain" id="sustain">
      <div className="inner">
        <SectionTitle eyebrow="SUSTAINABILITY" title={t('sustain.title')} />
        <div className="slider" ref={sliderRef}>
          <ul
            className="slides"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            onLostPointerCapture={onPointerCancel}
          >
            {track.map((slide, index) => {
              const offset = getOffset(index)
              const isCenter = offset === 0
              const title = titles[index % slides.length]
              return (
                <li
                  key={index}
                  className={isCenter ? 'active' : ''}
                  style={{
                    transform: `translate(calc(${offset} * var(--slide-w)), ${isCenter ? "0px" : "var(--slide-y)"})`,
                    transition: Math.abs(offset) > 2 ? 'none' : undefined
                  }}
                >
                  <img
                    src={slide.img}
                    alt={title}
                    loading="lazy"
                    draggable={false}
                  />                  <div className="label">
                    <span className="arrow">↗</span>
                    <strong>{title}</strong>
                  </div>
                </li>
              )
            })}
          </ul>
          <div className="nav-wrap">
            <button type="button" className="nav prev" onClick={goPrev} aria-label={t('common.prev')}>←</button>
            <button type="button" className="nav next" onClick={goNext} aria-label={t('common.next')}>→</button>
            <div className="pagenation">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={index === current % slides.length ? 'dot active' : 'dot'}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={t('sustain.goTo', { num: index + 1 })}
                  aria-current={index === current % slides.length ? "true" : undefined}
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
      </div>
    </section>
  )
}

export default Sustainability
