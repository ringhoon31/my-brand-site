import React from 'react'
import './News.css'
import { useTranslation } from 'react-i18next'
import useLoopSlider from '../../hooks/useLoopSlider'
import SectionTitle from '../common/SectionTitle'

// 라이카 갤러리 이미지 8장 (모두 2-my-theme 브랜치 public/images/leica에 존재)
const news = [
  { type: 'press', img: '/images/leica/gallery-news-01.webp' },
  { type: 'video', img: '/images/leica/gallery-news-02.webp' },
  { type: 'magazine', img: '/images/leica/gallery-news-03.webp' },
  { type: 'video', img: '/images/leica/gallery-news-04.webp' },
  { type: 'magazine', img: '/images/leica/gallery-news-05.webp' },
  { type: 'press', img: '/images/leica/gallery-news-06.png' },
  { type: 'video', img: '/images/leica/gallery-news-07.png' },
  { type: 'news', img: '/images/leica/gallery-news-08.png' },
]
const track = [...news, ...news]

const News = () => {
  const { t } = useTranslation()
  const { goNext, goPrev, getOffset } = useLoopSlider(track.length)

  return (
    <section className="section news" id="news">
      <div className="inner">
        <SectionTitle eyebrow="STORIES" title={t('news.title')} linkText={t('news.link')} linkHref="#news-list" />
        <div className="viewport" id="news-list">
          <ul className="cards">
            {track.map((item, index) => {
              const offset = getOffset(index)
              return (
                <li
                  key={index}
                  style={{
                    transform: `translateX(calc(${offset - index} * (100% + 18px)))`,
                    transition: offset < -2 || offset > 7 ? 'none' : undefined
                  }}
                >
                  <img src={item.img} alt={item.type} />
                  <div className="overlay"><h3>{t(`news.types.${item.type}`)}</h3></div>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="arrows">
          <button type="button" className="prev" onClick={goPrev} aria-label={t('common.prev')}>‹</button>
          <button type="button" className="next" onClick={goNext} aria-label={t('common.next')}>›</button>
        </div>
      </div>
    </section>
  )
}

export default News
