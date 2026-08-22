import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import en from '@/i18n/locales/en.json'
import ptBR from '@/i18n/locales/pt-BR.json'

export const DEFAULT_LANGUAGE = 'en'
export const SUPPORTED_LANGUAGES = ['en', 'pt-BR']

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      'pt-BR': { translation: ptBR },
    },
    supportedLngs: SUPPORTED_LANGUAGES,
    fallbackLng: {
      pt: ['pt-BR'],
      'pt-PT': ['pt-BR'],
      default: [DEFAULT_LANGUAGE],
    },
    load: 'currentOnly',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'lang',
    },
    interpolation: { escapeValue: false },
  })

const syncDocument = (language) => {
  document.documentElement.lang = language
  document.title = i18n.t('meta.title')
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', i18n.t('meta.description'))
}

syncDocument(i18n.resolvedLanguage ?? i18n.language)
i18n.on('languageChanged', syncDocument)

export default i18n
