import { Flex, LanguagePicker, Logo, MenuLink, Text } from '@roar/ui'
import { useState } from 'react'
import { useTranslation } from '@roar/locales'

import { ResetPinForm } from '@/components'

import { options, optionsLang } from './header.schema'

import logo from '/assets/logo-dark.svg'

export const AuthorizationHeader = (): JSX.Element => {
  const { i18n, t } = useTranslation()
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
      <MenuLink options={options(t)} closeOnSelect={true}>
        <Text fontSize="md">{t('about')}</Text>
      </MenuLink>
      <ResetPinForm />
    </Flex>
  )
}
