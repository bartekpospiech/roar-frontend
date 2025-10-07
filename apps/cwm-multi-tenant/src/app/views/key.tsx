import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'

import { KeyDetailsTabs } from '@/components'

const Key = () => {
  const { t } = useTranslation('keys')

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: 'key list', link: 'keys' },
          { label: 'key information', link: null },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('key_details')}
      </Heading>
      <KeyDetailsTabs />
    </Container>
  )
}

export default Key
