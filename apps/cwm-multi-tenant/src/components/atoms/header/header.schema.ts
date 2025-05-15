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
  // {
  //   label: t('license_agreement'),
  //   id: crypto.randomUUID(),
  //   testId: 'license-agreement',
  //   href: 'license',
  // },
  {
    label: t('privacy_statement'),
    id: crypto.randomUUID(),
    testId: 'privacy-statement',
    href: 'privacy-statement',
  },
]
export const optionsLang: LanguageOption = [
  { label: 'English', value: 'en', id: 'en', icon: EnglishIcon, testId: 'en-lang-button' },
  { label: 'Polski', value: 'pl', id: 'pl', icon: PolishIcon, testId: 'pl-lang-button' },
  { label: 'Svenska', value: 'se', id: 'se', icon: SwedishIcon, testId: 'se-lang-button' },
  { label: 'Deutsch', value: 'de', id: 'de', icon: GermanIcon, testId: 'de-lang-button' },
  { label: 'Suomi', value: 'fi', id: 'fi', icon: FinnishIcon, testId: 'fi-lang-button' },
]
