import keys_de from './dictionaries/de/keys.json'
import keys_en from './dictionaries/en/keys.json'
import keys_fi from './dictionaries/fi/keys.json'
import keys_pl from './dictionaries/pl/keys.json'
import keys_se from './dictionaries/se/keys.json'
import cylinders_de from './dictionaries/de/cylinders.json'
import cylinders_en from './dictionaries/en/cylinders.json'
import cylinders_fi from './dictionaries/fi/cylinders.json'
import cylinders_pl from './dictionaries/pl/cylinders.json'
import cylinders_se from './dictionaries/se/cylinders.json'
import translation_de from './dictionaries/de/translation.json'
import translation_en from './dictionaries/en/translation.json'
import translation_fi from './dictionaries/fi/translation.json'
import translation_pl from './dictionaries/pl/translation.json'
import translation_se from './dictionaries/se/translation.json'

export const resources = {
  de: {
    translation: translation_de,
    keys: keys_de,
    cylinders: cylinders_de,
  },
  en: {
    translation: translation_en,
    keys: keys_en,
    cylinders: cylinders_en,
  },
  fi: {
    translation: translation_fi,
    keys: keys_fi,
    cylinders: cylinders_fi,
  },
  pl: {
    translation: translation_pl,
    keys: keys_pl,
    cylinders: cylinders_pl,
  },
  se: {
    translation: translation_se,
    keys: keys_se,
    cylinders: cylinders_se,
  },
}
