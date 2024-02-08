import { useTranslation } from '@roar/locales'
import { Heading, Stack, Text } from '@roar/ui'

export const AuthTitle = (): JSX.Element => {
  const { t } = useTranslation()
  return (
    <Stack spacing={4} pb={8} data-testid="auth-form.title">
      <Text fontSize="4xl">{t('welcome_to')}</Text>
      <Heading as="h1" data-testid="auth-form.title.heading">
        CLIQ Web Manager
      </Heading>
    </Stack>
  )
}
