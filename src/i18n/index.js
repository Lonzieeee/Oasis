import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import { SUPPORTED_LANGUAGES } from './languages'
import en from './locales/en.json'
import sw from './locales/sw.json'

const STORAGE_KEY = 'oasis-language'

function getSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && SUPPORTED_LANGUAGES.includes(saved)) return saved
  } catch {
    // ignore storage errors
  }
  return 'en'
}

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    sw: { translation: sw },
  },
  lng: getSavedLanguage(),
  fallbackLng: 'en',
  supportedLngs: SUPPORTED_LANGUAGES,
  nonExplicitSupportedLngs: true,
  interpolation: {
    escapeValue: false,
  },
})

i18n.on('languageChanged', (language) => {
  try {
    localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // ignore storage errors
  }
  document.documentElement.lang = language === 'sw' ? 'sw' : language === 'en' ? 'en' : language
})

document.documentElement.lang = getSavedLanguage() === 'sw' ? 'sw' : 'en'

export default i18n
