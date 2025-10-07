import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'

import { CylinderDetailsTabs } from '@/components'

const Cylinder = () => {
  const { t } = useTranslation('cylinders')

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: 'cylinder list', link: 'cylinders' },
          { label: 'cylinder information', link: null },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('cylinder_details')}
      </Heading>
      <CylinderDetailsTabs />
    </Container>
  )
}

export default Cylinder
