
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import ko from './locales/ko.json'
import en from './locales/en.json'
import jp from './locales/jp.json' // 추가

const savedLang = localStorage.getItem('lang') || 'ko'

i18n
  .use(initReactI18next)
  .init({
    resources: {
      ko: { translation: ko },
      en: { translation: en },
      ja: { translation: jp } // 추가
    },
    lng: savedLang,
    fallbackLng: 'ko',
    interpolation: {
      escapeValue: false
    }
  })

document.documentElement.lang = savedLang

export default i18n
