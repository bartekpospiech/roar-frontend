import { UserIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Divider, Flex, IconButton, LanguagePicker, Stack } from '@roar/ui'
import { useState } from 'react'

import { KeyBox } from '@/components'

import { optionsLang } from './topbar.schema'

export const Topbar = (): JSX.Element => {
  const { i18n, t } = useTranslation()
  const selectedLanguage = localStorage.getItem('i18nextLng')
  const [selectedOption, setSelectedOption] = useState(selectedLanguage || 'en')

  const handleChange = (value: string | string[]) => {
    i18n.changeLanguage(value as string)
    setSelectedOption(value as string)
  }

  return (
    <Flex
      direction="row"
      justifyContent="flex-end"
      position="sticky"
      top="0"
      alignItems="center"
      bg="white"
      borderBottom="1px solid"
      borderColor="blackAlpha.200"
      px={4}
      py={2}
      zIndex={3}
      data-testid="topbar"
    >
      <Stack direction="row" justify="flex-end" spacing={6} alignItems="center">
        <KeyBox />
        <LanguagePicker selectedOption={selectedOption} options={optionsLang} onChange={handleChange} />
        <Divider orientation="vertical" color="blackAlpha.400" h="48px" />
        <IconButton
          variant="round"
          bg="brand.100"
          p={2}
          size="md"
          isRound
          icon={<UserIcon color="brand.800" />}
          aria-label={t('user_profile')}
        />
      </Stack>
    </Flex>
  )
}
