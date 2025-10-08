import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useAtomValue } from 'jotai'

import { PropertyDetailsTabs } from '@/components'
import { singleProperty } from '@/store'

const Property = () => {
  const { t } = useTranslation('properties')
  const { identifier } = useAtomValue(singleProperty)

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: 'property list', link: 'properties' },
          { label: 'property information', link: null },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('property-details')} - {identifier}
      </Heading>
      <PropertyDetailsTabs />
    </Container>
  )
}

export default Property
