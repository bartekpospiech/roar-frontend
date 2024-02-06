import { EnglishIcon, FinnishIcon, GermanIcon, PolishIcon, SwedishIcon } from '@roar/icons'
import i18n from '@roar/locales/src/i18n'

type LanguageOption = {
  label: string
  value: string
  id: string
  icon: React.FC
  testId: string
}[]

export const options = (t: (typeof i18n)['t']) => [
  {
    label: t('license_agreement'),
    id: crypto.randomUUID(),
    testId: 'license-agreement',
    href: 'license',
  },
  {
    label: t('information_notice'),
    id: crypto.randomUUID(),
    testId: 'information-notice',
    href: 'notice',
  },
]

export const optionsLang: LanguageOption = [
  { label: i18n.t('lang.english'), value: 'en', id: 'en', icon: EnglishIcon, testId: 'en-lang-button' },
  { label: i18n.t('lang.polish'), value: 'pl', id: 'pl', icon: PolishIcon, testId: 'pl-lang-button' },
  { label: i18n.t('lang.swedish'), value: 'se', id: 'se', icon: SwedishIcon, testId: 'se-lang-button' },
  { label: i18n.t('lang.german'), value: 'de', id: 'de', icon: GermanIcon, testId: 'de-lang-button' },
  { label: i18n.t('lang.finnish'), value: 'fi', id: 'fi', icon: FinnishIcon, testId: 'fi-lang-button' },
]
