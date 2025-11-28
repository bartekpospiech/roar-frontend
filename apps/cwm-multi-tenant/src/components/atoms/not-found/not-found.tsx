import { useTranslation } from '@roar/locales'
import { Center, Heading, Image, Stack, Text } from '@roar/ui'

import notFound from './no_results.svg'

type NotFoundProps = {
  title?: string
  description?: string
}

export const NotFound = ({ title = 'not_found', description }: NotFoundProps) => {
  const { t } = useTranslation()
  return (
    <Center>
      <Stack pt={10}>
        <Image src={notFound} alt={t('not_found')} />
        <Heading size="md" textAlign="center">
          {t(title)}
        </Heading>
        {description && <Text>{t(description)}</Text>}
      </Stack>
    </Center>
  )
}
