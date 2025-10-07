import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'

import { PropertyDetailsTabs } from '@/components'

const Property = () => {
  const { t } = useTranslation('properties')

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: 'property list', link: 'properties' },
          { label: 'property information', link: null },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('property-details')}
      </Heading>
      <PropertyDetailsTabs />
    </Container>
  )
}

export default Property
