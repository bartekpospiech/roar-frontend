import { loadLanguage, useTranslation } from '@roar/locales'
import { Flex, LanguagePicker, Logo } from '@roar/ui'
import { useAtom } from 'jotai'
import { useEffect } from 'react'

import { ResetPinForm } from '@/components'
import { languageAtom } from '@/store'
import { optionsLang } from '@/utils'

import logo from '/assets/logo-dark.svg'

export const AuthorizationHeader = () => {
  const { t } = useTranslation()
  const [selectedOption, setSelectedOption] = useAtom(languageAtom)

  useEffect(() => {
    loadLanguage(selectedOption)
  }, [])

  const handleChange = async (value: string | string[]) => {
    const lang = Array.isArray(value) ? value[0] : value
    setSelectedOption(lang)
    await loadLanguage(lang)
  }

  return (
    <Flex align="center" data-testid="header" gap={8}>
      <Logo href="/" src={logo} />
      <LanguagePicker
        options={optionsLang}
        selectedOption={selectedOption}
        onChange={handleChange}
        langString={t('language')}
      />
      <ResetPinForm />
    </Flex>
  )
}
