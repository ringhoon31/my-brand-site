import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useInView from '../../hooks/useInView'
import './About.css'

// Reuse the study branch's count-up, with cleanup and reduced-motion support.
const CountUp = ({ end, active, delay = 0, animate = true, group = true }) => {
  const [value, setValue] = useState(animate ? 0 : end)

  useEffect(() => {
    if (!active) return

    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(end)
      return
    }

    let frameId = null
    const timeoutId = window.setTimeout(() => {
      const startTime = performance.now()
      const duration = 1400

      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setValue(Math.round(end * eased))
        if (progress < 1) frameId = requestAnimationFrame(tick)
      }

      frameId = requestAnimationFrame(tick)
    }, delay)

    return () => {
      clearTimeout(timeoutId)
      if (frameId !== null) cancelAnimationFrame(frameId)
    }
  }, [active, animate, delay, end])

  return <strong>{group ? value.toLocaleString() : value}</strong>
}

const About = () => {
  const { t } = useTranslation()
  const desc = t('about.desc', { returnObjects: true })
  const stats = t('about.stats', { returnObjects: true })
  const [statsRef, inView] = useInView(0.25)

  return (
    <section className="section about" id="about">
      <div className="inner">
        <SectionTitle
          eyebrow="ABOUT US"
          title={t('about.title')}
          linkText={t('about.button')}
          linkHref="#exhibitions"
        >
          {desc.map((line, index) => <p key={index}>{line}</p>)}
        </SectionTitle>

        <ul
          id="about-stats"
          className={inView ? 'about__stats is-visible' : 'about__stats'}
          ref={statsRef}
        >
          {stats.map((item, index) => (
            <li
              key={index}
              className="about__stat"
              style={{ '--reveal-delay': `${index * 130}ms` }}
            >
              <div className="about__stat-value">
                <CountUp
                  end={item.num}
                  active={inView}
                  delay={index * 130}
                  group={index !== 0}
                />
                {item.unit && <span className="about__stat-unit">{item.unit}</span>}
              </div>
              <p className="about__stat-label">{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default About
