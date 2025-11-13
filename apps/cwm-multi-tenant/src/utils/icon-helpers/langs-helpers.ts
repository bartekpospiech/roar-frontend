import {
  ArabicIcon,
  BrazilIcon,
  ChineseIcon,
  CzechIcon,
  DenmarkIcon,
  EnglishIcon,
  FinnishIcon,
  FrenchIcon,
  GermanIcon,
  HungaryIcon,
  ItalianIcon,
  JapaneseIcon,
  KoreanIcon,
  NetherdlandIcon,
  NorwayIcon,
  PolishIcon,
  RomaniaIcon,
  RussianIcon,
  SerbianIcon,
  SpanishIcon,
  SwedishIcon,
  TaiwanIcon,
  TurkishIcon,
  USIcon,
} from '@roar/icons'

type LanguageOption = {
  label: string
  value: string
  id: string
  icon: React.FC
  testId: string
}[]

export const optionsLang: LanguageOption = [
  { label: 'Dansk', value: 'da-DK', id: 'dk', icon: DenmarkIcon, testId: 'dk-lang-button' },
  { label: 'Deutsch', value: 'de', id: 'de', icon: GermanIcon, testId: 'de-lang-button' },
  { label: 'English (UK)', value: 'en-GB', id: 'en-GB', icon: EnglishIcon, testId: 'en-GB-lang-button' },
  { label: 'English (US)', value: 'en-US', id: 'en-US', icon: USIcon, testId: 'en-US-lang-button' },
  { label: 'Español', value: 'es', id: 'es', icon: SpanishIcon, testId: 'es-lang-button' },
  { label: 'French', value: 'fr', id: 'fr', icon: FrenchIcon, testId: 'fr-lang-button' },
  { label: 'Italiano', value: 'it', id: 'it', icon: ItalianIcon, testId: 'it-lang-button' },
  { label: 'Magyar', value: 'hu', id: 'hu', icon: HungaryIcon, testId: 'hu-lang-button' },
  { label: 'Nederlands', value: 'nl', id: 'nl', icon: NetherdlandIcon, testId: 'nl-lang-button' },
  { label: 'Norsk', value: 'no', id: 'no', icon: NorwayIcon, testId: 'no-lang-button' },
  { label: 'Polski', value: 'pl', id: 'pl', icon: PolishIcon, testId: 'pl-lang-button' },
  { label: 'Português', value: 'pt-BR', id: 'pt-BR', icon: BrazilIcon, testId: 'pt-lang-button' },
  { label: 'Romanian', value: 'ro', id: 'ro', icon: RomaniaIcon, testId: 'ro-lang-button' },
  { label: 'Suomi', value: 'fi', id: 'fi', icon: FinnishIcon, testId: 'fi-lang-button' },
  { label: 'Svenska', value: 'se', id: 'se', icon: SwedishIcon, testId: 'se-lang-button' },
  { label: 'Türkçe', value: 'tr', id: 'tr', icon: TurkishIcon, testId: 'tr-lang-button' },
  { label: 'Čeština', value: 'cs-CZ', id: 'cs-CZ', icon: CzechIcon, testId: 'cs-CZ-lang-button' },
  { label: 'Русский', value: 'ru', id: 'ru', icon: RussianIcon, testId: 'ru-lang-button' },
  { label: 'Српски', value: 'sr-RS', id: 'sr', icon: SerbianIcon, testId: 'sr-lang-button' },
  { label: 'العربية (السعودية)', value: 'ar-SA', id: 'ar-SA', icon: ArabicIcon, testId: 'ar-SA-lang-button' },
  { label: '中文 (中国)', value: 'zh-CN', id: 'zh-CN', icon: ChineseIcon, testId: 'zh-CN-lang-button' },
  { label: '中文 (台灣)', value: 'zh-TW', id: 'zh-TW', icon: TaiwanIcon, testId: 'zh-TW-lang-button' },
  { label: '日本語', value: 'ja', id: 'ja', icon: JapaneseIcon, testId: 'ja-lang-button' },
  { label: '한국어', value: 'ko', id: 'ko', icon: KoreanIcon, testId: 'ko-lang-button' },
]
