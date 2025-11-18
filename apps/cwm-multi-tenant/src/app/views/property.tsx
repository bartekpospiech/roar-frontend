import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useAtomValue } from 'jotai'

import { PropertyDetailsTabs } from '@/components'
import { singleProperty } from '@/store'

const Property = () => {
  const { t } = useTranslation()
  const { identifier, name } = useAtomValue(singleProperty)

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: t('properties'), link: 'properties' },
          { label: t('property-details'), link: null },
        ]}
        dashboardText={t('home')}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {`${identifier} - ${name}`}
      </Heading>
      <PropertyDetailsTabs />
    </Container>
  )
}

export default Property
