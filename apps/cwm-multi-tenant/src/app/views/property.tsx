import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'

import { PropertyDetailsTabs } from '@/components'

const Property = () => {
  const { t } = useTranslation('properties')
  const paths = location.pathname.split('/').filter(Boolean)
  return (
    <Container p={4} spacing={2}>
      <Breadcrumb paths={paths} />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('property-details')}
      </Heading>
      <PropertyDetailsTabs />
    </Container>
  )
}

export default Property
