import { useTranslation } from '@roar/locales'
import { Flex, LanguagePicker, Logo } from '@roar/ui'
import { useState } from 'react'

import { ResetPinForm } from '@/components'

import { optionsLang } from './header.schema'

import logo from '/assets/logo-dark.svg'

export const AuthorizationHeader = (): React.JSX.Element => {
  const { i18n } = useTranslation()
  const selectedLanguage = localStorage.getItem('i18nextLng')
  const [selectedOption, setSelectedOption] = useState(selectedLanguage || 'en')

  const handleChange = (value: string | string[]) => {
    i18n.changeLanguage(value as string)
    setSelectedOption(value as string)
  }

  return (
    <Flex align="center" data-testid="header" gap={8}>
      <Logo href="/" src={logo} />
      <LanguagePicker options={optionsLang} selectedOption={selectedOption} onChange={handleChange} />
      <ResetPinForm />
    </Flex>
  )
}
