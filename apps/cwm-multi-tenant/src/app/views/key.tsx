import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'

import { KeyDetailsTabs } from '@/components'

const Key = () => {
  const { t } = useTranslation('keys')
  const paths = location.pathname.split('/').filter(Boolean)
  return (
    <Container p={4} spacing={2}>
      <Breadcrumb paths={paths} />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('key_details')}
      </Heading>
      <KeyDetailsTabs />
    </Container>
  )
}

export default Key
