import { EnglishIcon, FinnishIcon, GermanIcon, PolishIcon, SwedishIcon } from '@roar/icons'

type LanguageOption = {
  label: string
  href: string
  id: string
  icon: React.FC
  testId: string
}[]

export const options: LanguageOption = [
  { label: 'English', id: 'en', icon: EnglishIcon, testId: 'en-lang-button', href: 'en' },
  { label: 'Polish', id: 'pl', icon: PolishIcon, testId: 'pl-lang-button', href: 'pl' },
  { label: 'Swedish', id: 'se', icon: SwedishIcon, testId: 'se-lang-button', href: 'se' },
  { label: 'German', id: 'de', icon: GermanIcon, testId: 'de-lang-button', href: 'de' },
  { label: 'Finnish', id: 'fi', icon: FinnishIcon, testId: 'fi-lang-button', href: 'fi' },
]
