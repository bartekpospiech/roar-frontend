import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useAtomValue } from 'jotai'

import { KeyDetailsTabs } from '@/components'
import { singleKey } from '@/store'

const Key = () => {
  const { t } = useTranslation('keys')
  const { marking } = useAtomValue(singleKey)

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: 'key list', link: 'keys' },
          { label: 'key information', link: null },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('key_details')} - {marking}
      </Heading>
      <KeyDetailsTabs />
    </Container>
  )
}

export default Key
