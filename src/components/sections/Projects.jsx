import React from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import './Projects.css'

// Figma에서 준비한 라이카 프로그램 이미지 2장
const projectImage = [
  { img: '/images/leica/program-01.webp' },
  { img: '/images/leica/program-02.webp' }
]

const Projects = () => {
  const { t } = useTranslation()
  const projects = t('projects.items', { returnObjects: true })

  return (
    <section className="section projects" id="projects">
      <div className="inner">
        <SectionTitle
          eyebrow="PROGRAMS"
          title={t('projects.title')}
          linkText={t('projects.link')}
          linkHref="#programs-list"
        />

        <div id="programs-list">
          {projects.map((item, index) => (
            <div key={index} className={index % 2 === 1 ? 'row reverse' : 'row'}>
              <div className="photo">
                <img src={projectImage[index].img} alt={item.name} loading="lazy" />
                <p>{item.name} <small>{item.meta}</small></p>
              </div>
              <div className="desc">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <Button href="#exhibitions">{t('projects.button')}</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
