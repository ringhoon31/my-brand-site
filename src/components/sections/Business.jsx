
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import './Business.css'

const exhibitions = [
  { en: 'EXHIBITION NEWS', img: '/images/leica/exhibition-01.webp' },
  { en: 'ANNIVERSARY', img: '/images/leica/exhibition-02.webp' },
  { en: 'GALLERY SPACE', img: '/images/leica/exhibition-03.webp' },
  { en: 'COLLECTION', img: '/images/leica/exhibition-04.webp' },
  { en: 'EVENTS', img: '/images/leica/exhibition-05.webp' }
]

const Business = () => {
  const { t } = useTranslation()
  const texts = t('business.items', { returnObjects: true })
  const [activeIndex, setActiveIndex] = useState(1)

  return (
    <section className="section business" id="exhibitions">
      <div className="inner">
        <SectionTitle
          eyebrow="EXHIBITIONS"
          title={t('business.title')}
        />

        <ul className="cards">
          {exhibitions.map((item, index) => (
            <li
              key={item.en}
              className={index === activeIndex ? 'active' : ''}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setActiveIndex(index)
                }
              }}
            >
              <img src={item.img} alt="" loading="lazy" />

              {/* 이미지 왼쪽 위 번호 */}
              <span className="card-number">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="text">
                <p className="en">{item.en}</p>
                <h3>{texts[index].name}</h3>
                <p className="desc">{texts[index].desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Business
