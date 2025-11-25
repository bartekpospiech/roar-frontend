import { LogoutIcon, UserIcon } from '@roar/icons'
import { loadLanguage, useTranslation } from '@roar/locales'
import { Box, Button, Flex, IconButton, LanguagePicker, Popover, Separator, Spinner, Stack, Text } from '@roar/ui'
import { Link, useRouteContext } from '@tanstack/react-router'
import { useAtom } from 'jotai'
import { useEffect } from 'react'

import { KeyBox } from '@/components'
import { useLogout } from '@/hooks'
import { languageAtom } from '@/store'
import { AppRoute } from '@/utils'
import { optionsLang } from '@/utils'

export const Topbar = () => {
  const { t } = useTranslation()
  const [selectedOption, setSelectedOption] = useAtom(languageAtom)

  const { handleLogout, isLoggingOut } = useLogout()
  const user = useRouteContext({ from: '/_app', select: context => context.user })

  useEffect(() => {
    loadLanguage(selectedOption)
  }, [])

  const handleChange = async (value: string | string[]) => {
    const lang = Array.isArray(value) ? value[0] : value
    setSelectedOption(lang)
    await loadLanguage(lang)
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
      px={8}
      py={1}
      zIndex={3}
      data-testid="topbar"
    >
      <Flex>
        <Text color="blackAlpha.700">{sessionStorage.getItem('mksName')}</Text>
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
        <Separator orientation="vertical" color="blackAlpha.300" h="48px" />
        <KeyBox />
        <Separator orientation="vertical" color="blackAlpha.300" h="48px" />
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
            {user.getDisplayName()}
          </Text>
          <Text color="blackAlpha.700" fontSize="xs">
            name@assaabloy.com
          </Text>
          <Separator my={4} />
          <Link to={AppRoute.SYSTEM_SETTINGS}>
            <Text>{t('account_settings')}</Text>
          </Link>
          <Separator my={4} />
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
