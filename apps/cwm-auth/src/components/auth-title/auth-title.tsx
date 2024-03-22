import { useTranslation } from '@roar/locales'
import { Heading, Stack, Text } from '@roar/ui'

export const AuthTitle = (): JSX.Element => {
  const { t } = useTranslation()
  return (
    <Stack spacing={4} pb={6} data-testid="auth-form.title">
      <Text fontSize={{ base: '2xl', lg: '3xl', xl: '4xl' }}>{t('welcome_to')}</Text>
      <Heading as="h1" data-testid="auth-form.title.heading" fontSize={{ base: '2xl', lg: '3xl', xl: '4xl' }}>
        CLIQ Web Manager
      </Heading>
      <Text fontWeight="bold" fontSize="xl" pt={6}>
        {t('log_in')}
      </Text>
    </Stack>
  )
}
