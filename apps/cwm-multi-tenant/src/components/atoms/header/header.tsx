import { loadLanguage, useTranslation } from '@roar/locales'
import { Flex, LanguagePicker, Logo } from '@roar/ui'
import { useEffect, useState } from 'react'

import { ResetPinForm } from '@/components'
import { optionsLang } from '@/utils'

import logo from '/assets/logo-dark.svg'

export const AuthorizationHeader = () => {
  const { t } = useTranslation()
  const savedLang = localStorage.getItem('appLanguage') || 'en-GB'
  const [selectedOption, setSelectedOption] = useState(savedLang)

  useEffect(() => {
    loadLanguage(savedLang)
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
