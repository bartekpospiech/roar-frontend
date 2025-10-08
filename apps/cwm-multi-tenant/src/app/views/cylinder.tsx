import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useAtomValue } from 'jotai'

import { CylinderDetailsTabs } from '@/components'
import { singleCylinder } from '@/store'

const Cylinder = () => {
  const { t } = useTranslation('cylinders')
  const { marking } = useAtomValue(singleCylinder)

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: 'cylinder list', link: 'cylinders' },
          { label: 'cylinder information', link: null },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('cylinder_details')} - {marking}
      </Heading>
      <CylinderDetailsTabs />
    </Container>
  )
}

export default Cylinder
