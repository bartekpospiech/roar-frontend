import { useTranslation } from '@roar/locales'
import { Heading, Stack, Text } from '@roar/ui'

export const AuthTitle = (): React.JSX.Element => {
  const { t } = useTranslation()
  return (
    <Stack gap={4} pb={6} data-testid="auth-form.title">
      <Text fontSize="4xl">{t('welcome_to')}</Text>
      <Heading as="h1" data-testid="auth-form.title.heading" fontSize="4xl">
        CLIQ Web Manager
      </Heading>
      <Text fontWeight="bold" fontSize="xl" pt={6}>
        {t('log_in')}
      </Text>
    </Stack>
  )
}
