import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'

import { CylinderDetailsTabs } from '@/components'

const Cylinder = () => {
  const { t } = useTranslation('cylinders')
  const paths = location.pathname.split('/').filter(Boolean)
  return (
    <Container p={4} spacing={2}>
      <Breadcrumb paths={paths} />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('cylinder_details')}
      </Heading>
      <CylinderDetailsTabs />
    </Container>
  )
}

export default Cylinder
