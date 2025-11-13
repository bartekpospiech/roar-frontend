import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import translation_enGB from './dictionaries/en-GB/translation.json'

i18n.use(initReactI18next).init({
  fallbackLng: 'en-GB',
  debug: true,
  resources: {
    'en-GB': {
      translation: translation_enGB,
    },
  },
  interpolation: {
    escapeValue: false,
  },
})

export async function loadLanguage(lng: string) {
  if (!i18n.hasResourceBundle(lng, 'translation')) {
    try {
      const translation = await import(`./dictionaries/${lng}/translation.json`)
      i18n.addResourceBundle(lng, 'translation', translation.default)
    } catch (err) {
      console.error(`Failed to load translations for ${lng}:`, err)
    }
  }

  await i18n.changeLanguage(lng)
  localStorage.setItem('appLanguage', lng)
}

export default i18n
