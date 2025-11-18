import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useAtomValue } from 'jotai'

import { CylinderDetailsTabs } from '@/components'
import { singleCylinder } from '@/store'

const Cylinder = () => {
  const { t } = useTranslation()
  const { marking, name } = useAtomValue(singleCylinder)

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: t('cylinders'), link: 'cylinders' },
          { label: t('cylinder_details'), link: null },
        ]}
        dashboardText={t('home')}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {name ? `${marking} - ${name}` : marking}
      </Heading>
      <CylinderDetailsTabs />
    </Container>
  )
}

export default Cylinder
