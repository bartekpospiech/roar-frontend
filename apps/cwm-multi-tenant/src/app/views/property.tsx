import { useTranslation } from '@roar/locales'
import { Breadcrumb, Heading } from '@roar/ui'
import { Container } from '@roar/ui-v2'
import { createBreadcrumbPaths } from '@roar/utils'
import { useLocation } from 'react-router-dom'

import { PropertyDetailsTabs } from '@/components'

const Property = () => {
  const { t } = useTranslation('properties')
  const { pathname } = useLocation()

  return (
    <Container p={4}>
      <Breadcrumb paths={createBreadcrumbPaths(pathname)} />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('property-details')}
      </Heading>
      <PropertyDetailsTabs />
    </Container>
  )
}

export default Property
