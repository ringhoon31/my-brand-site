import React from 'react'
import { useTranslation } from 'react-i18next'
import Button from '../common/Button'
import './Recruit.css'

const Recruit = () => {
  const { t } = useTranslation()

  return (
    <section className="section recruit" id="contact">
      <div className="inner">
        <h2>{t('recruit.title')}</h2>
        <p>{t('recruit.desc')}</p>

        <div className="buttons">
          <Button className="white" href="#projects">
            {t('recruit.careers')}
          </Button>
          <Button className="line" href="#exhibitions">
            {t('recruit.contact')}
          </Button>
        </div>
      </div>
    </section>
  )
}

export default Recruit
