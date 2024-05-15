import { useTranslation } from '@roar/locales'
import { Container, Heading } from '@roar/ui'

const KeyList = () => {
  const { t } = useTranslation('keys')
  return (
    <Container p={2} spacing={2}>
      <Heading as="h1" fontSize="2xl">
        {t('keys')}
      </Heading>
    </Container>
  )
}

export default KeyList
