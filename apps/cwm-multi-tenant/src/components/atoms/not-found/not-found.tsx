import { useTranslation } from '@roar/locales'
import { Center, Heading, Stack, Text } from '@roar/ui'

type NotFoundProps = {
  title?: string
  description?: string
}

export const NotFound = ({ title = 'not_found', description }: NotFoundProps): JSX.Element => {
  const { t } = useTranslation()
  return (
    <Center>
      <Stack>
        <img src="/landlord/not_found.png" />
        <Heading size="md" textAlign="center">
          {t(title)}
        </Heading>
        {description && <Text>{t(description)}</Text>}
      </Stack>
    </Center>
  )
}
