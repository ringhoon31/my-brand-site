import React, { useRef } from 'react'
import './News.css'
import { useTranslation } from 'react-i18next'
import useLoopSlider from '../../hooks/useLoopSlider'
import SectionTitle from '../common/SectionTitle'

const news = [
  { type: 'press', img: '/images/leica/gallery-news-01.webp' },
  { type: 'video', img: '/images/leica/gallery-news-02.webp' },
  { type: 'magazine', img: '/images/leica/gallery-news-03.webp' },
  { type: 'video', img: '/images/leica/gallery-news-04.webp' },
  { type: 'magazine', img: '/images/leica/gallery-news-05.webp' },
  { type: 'press', img: '/images/leica/gallery-news-06.webp' },
  { type: 'video', img: '/images/leica/gallery-news-07.webp' },
  { type: 'news', img: '/images/leica/gallery-news-08.webp' },
]
const track = [...news, ...news]

const News = () => {
  const { t } = useTranslation()
  const { current, goNext, goPrev, getOffset } = useLoopSlider(track.length)
  const progress = ((current % news.length) + 1) / news.length * 100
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

  return (
    <section className="section news" id="news">
      <div className="inner">
        <SectionTitle eyebrow="STORIES" title={t('news.title')} linkText={t('news.link')} linkHref="#news-list" />
        <div className="viewport" id="news-list"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onLostPointerCapture={onPointerCancel}>
          <ul className="cards">
            {track.map((item, index) => {
              const offset = getOffset(index)
              return (
                <li key={index}
                  style={{
                    transform: `translateX(calc(${offset - index} * (100% + 18px)))`,
                    transition: offset < -2 || offset > 7 ? 'none' : undefined
                  }}>
                  <img src={item.img} alt={t(`news.types.${item.type}`)} draggable={false} loading="lazy" />
                  <div className="overlay"><h3>{t(`news.types.${item.type}`)}</h3></div>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="news-controls">
        <div className="progress" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </div>
        <div className="arrows">
          <button type="button" className="prev" onClick={goPrev} aria-label={t('common.prev')}>‹</button>
          <button type="button" className="next" onClick={goNext} aria-label={t('common.next')}>›</button>
        </div>
        </div>
      </div>
    </section>
  )
}

export default News
