import React from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import Button from '../common/Button'
import useInView from '../../hooks/useInView'
import './Projects.css'

// 기존 라이카 프로그램 이미지 2장 유지
const projectImage = [
  { img: '/images/leica/program-01.webp' },
  { img: '/images/leica/program-02.webp' }
]

// 9-scroll-inview 실습의 화면 진입 감지 및 순차 등장 방식
function ProjectRow({ item, image, reverse, buttonText }) {
  const [ref, inView] = useInView(0.15)
  const rowClass = ['row', reverse && 'reverse', inView && 'in-view'].filter(Boolean).join(' ')
  const descList = Array.isArray(item.desc) ? item.desc : [item.desc]

  return (
    <div ref={ref} className={rowClass}>
      <div className="photo reveal fade" style={{ '--delay': '0.9s' }}>
        <img src={image} alt={item.name} loading="lazy" />
        <p>{item.name} <small>{item.meta}</small></p>
      </div>
      <div className="desc">
        <h3 className="reveal">{item.title}</h3>
        <div className="desc-wrap">
          {descList.map((line, index) => (
            <p
              key={index}
              className="reveal"
              style={{ '--delay': `${0.3 + index * 0.1}s` }}
            >
              {line}
            </p>
          ))}
        </div>
        <div className="reveal" style={{ '--delay': '0.6s' }}>
          <Button href="#exhibitions">{buttonText}</Button>
        </div>
      </div>
    </div>
  )
}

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
            <ProjectRow
              key={index}
              item={item}
              image={projectImage[index].img}
              reverse={index % 2 === 1}
              buttonText={t('projects.button')}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
