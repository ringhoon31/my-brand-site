import React, { useTransition } from 'react'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import './Projects.css'
import { useTranslation } from 'react-i18next'
const projectImage = [
  { img: '/images/project-1.jpg' },
  { img: '/images/sustain-2.jpg' }
]
const Projects = () => {
  const { t } = useTranslation()
  const projects = t('projects.items', { returnObjects: true })
  return (
    <section className='section gray projects' id='projects'>
      <div className="inner">

        <SectionTitle
          eyebrow="PROJECTS"
          title={t('projects.title')}
          linkText={t('projects.link')}
          linkClass='sm'
        />
        {projects.map((item, index) => (
          <div key={index} className={index % 2 == 1 ? 'row reverse' : 'row'}>
            <div className='photo'>
              <img src={projectImage[index].img} alt={item.name} />
              <p>{item.name} <small>{item.meta}</small></p>
            </div>
            <div className='desc'>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <Button>{t('projects.button')}</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects