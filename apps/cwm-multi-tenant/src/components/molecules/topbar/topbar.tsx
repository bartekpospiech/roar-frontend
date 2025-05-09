import { LogoutIcon, UserIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Divider, Flex, LanguagePicker, Popover, Spinner, Stack, Text } from '@roar/ui'
import { Button, IconButton } from '@roar/ui-v2'
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { AppRoute } from '@/app/routes'
import { KeyBox } from '@/components'
import { useLogout, useSystemSession } from '@/hooks'

import { optionsLang } from './topbar.schema'

export const Topbar = (): JSX.Element => {
  const { i18n, t } = useTranslation('translation')
  const selectedLanguage = localStorage.getItem('i18nextLng')
  const [selectedOption, setSelectedOption] = useState(selectedLanguage || 'en')

  const { handleLogout, isLoggingOut } = useLogout()
  const { administrator } = useSystemSession()

  const handleChange = (value: string | string[]) => {
    i18n.changeLanguage(value as string)
    setSelectedOption(value as string)
  }

  return (
    <Stack
      direction="row"
      position="sticky"
      justifyContent="space-between"
      top="0"
      alignItems="center"
      bg="white"
      borderBottom="1px solid"
      borderColor="blackAlpha.200"
      px={6}
      py={1}
      zIndex={3}
      data-testid="topbar"
    >
      <Flex>
        <Text color="blackAlpha.700">{sessionStorage.getItem('mksType')}</Text>
      </Flex>
      <Flex align="center">
        <Box pr={8} pl={2}>
          <LanguagePicker
            selectedOption={selectedOption}
            options={optionsLang}
            onChange={handleChange}
            langString={t('language')}
          />
        </Box>
        <Divider orientation="vertical" color="blackAlpha.300" h="48px" />
        <KeyBox />
        <Divider orientation="vertical" color="blackAlpha.300" h="48px" />
        <Popover
          size="sm"
          placement="bottom"
          contentMargin={2}
          buttonTrigger={
            <Box>
              <IconButton
                variant="plain"
                rounded="full"
                bg="{colors.brand.100}"
                w={10}
                h={10}
                p={2}
                ml={8}
                mr={2}
                size="md"
                icon={<UserIcon color="primary.light" />}
                aria-label={t('user_profile')}
              />
            </Box>
          }
        >
          <Text color="black" fontWeight="bold">
            {administrator?.userAccount?.displayName}
          </Text>
          <Text color="blackAlpha.700" fontSize="xs">
            name@assaabloy.com
          </Text>
          <Divider borderBottom="1px solid" borderColor="blackAlpha.300" my={4} />
          <Link to={AppRoute.SYSTEM_SETTINGS}>
            <Text>{t('account_settings')}</Text>
          </Link>
          <Divider borderBottom="1px solid" borderColor="blackAlpha.300" my={4} />
          <Button
            variant="ghost"
            size="md"
            color="{colors.brand.600}"
            fontWeight="normal"
            fontSize="sm"
            onClick={() => handleLogout()}
          >
            {isLoggingOut ? (
              <>
                <Spinner size="xs" color="primary.light" />
                {t('logging_out')}
              </>
            ) : (
              <>
                <LogoutIcon color="{colors.primary.light}" /> {t('log_out')}
              </>
            )}
          </Button>
        </Popover>
      </Flex>
    </Stack>
  )
}
