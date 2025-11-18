import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useAtomValue } from 'jotai'

import { KeyDetailsTabs } from '@/components'
import { singleKey } from '@/store'

const Key = () => {
  const { t } = useTranslation()
  const { marking, name } = useAtomValue(singleKey)
  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: t('keys'), link: 'keys' },
          { label: t('key_details'), link: null },
        ]}
        dashboardText={t('home')}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {name ? `${marking} - ${name}` : marking}
      </Heading>
      <KeyDetailsTabs />
    </Container>
  )
}
export default Key
