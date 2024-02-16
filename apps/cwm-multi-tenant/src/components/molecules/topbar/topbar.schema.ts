import { EnglishIcon, FinnishIcon, GermanIcon, PolishIcon, SwedishIcon } from '@roar/icons'

type LanguageOption = {
  label: string
  value: string
  id: string
  icon: React.FC
  testId: string
}[]

export const optionsLang: LanguageOption = [
  { label: 'English', value: 'en', id: 'en', icon: EnglishIcon, testId: 'en-lang-button' },
  { label: 'Polski', value: 'pl', id: 'pl', icon: PolishIcon, testId: 'pl-lang-button' },
  { label: 'Svenska', value: 'se', id: 'se', icon: SwedishIcon, testId: 'se-lang-button' },
  { label: 'Deutsch', value: 'de', id: 'de', icon: GermanIcon, testId: 'de-lang-button' },
  { label: 'Suomalainen', value: 'fi', id: 'fi', icon: FinnishIcon, testId: 'fi-lang-button' },
]
