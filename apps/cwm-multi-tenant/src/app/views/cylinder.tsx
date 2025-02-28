import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { createBreadcrumbPaths } from '@roar/utils'
import { useLocation } from 'react-router-dom'

import { CylinderDetailsTabs } from '@/components'

const Cylinder = () => {
  const { t } = useTranslation('cylinders')
  const { pathname } = useLocation()

  return (
    <Container p={4} spacing={2}>
      <Breadcrumb paths={createBreadcrumbPaths(pathname)} />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('cylinder_details')}
      </Heading>
      <CylinderDetailsTabs />
    </Container>
  )
}

export default Cylinder
