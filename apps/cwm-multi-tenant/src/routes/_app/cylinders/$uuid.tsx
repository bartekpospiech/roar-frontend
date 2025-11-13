import { PermissionLevel, singleCylinderQuery } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, redirect, useParams } from '@tanstack/react-router'
import z from 'zod'

import { CylinderDetailsTabs } from '@/components'

const Cylinder = () => {
  const { t } = useTranslation('cylinders')
  const { uuid } = useParams({
    from: '/_app/cylinders/$uuid',
  })
  const { data } = useSuspenseQuery(singleCylinderQuery(uuid))

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          {
            label: t('dashboard', { ns: 'translation' }),
            to: '/dashboard',
          },
          {
            label: t('cylinder_list', { ns: 'translation' }),
            to: '/cylinders',
          },
          {
            label: t('cylinder_information', { ns: 'translation' }),
          },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {t('cylinder_details')} - {data.marking}
      </Heading>
      <CylinderDetailsTabs />
    </Container>
  )
}

export const Route = createFileRoute('/_app/cylinders/$uuid')({
  validateSearch: z.object({ tab: z.string().optional() }),
  beforeLoad: ({ context: { user } }) => {
    if (!user.hasPermissions('CYLINDER', PermissionLevel.VIEW)) {
      throw redirect({
        to: '/no-access',
      })
    }
  },
  loader: async ({ context: { queryClient }, params: { uuid } }) => {
    await queryClient.prefetchQuery(singleCylinderQuery(uuid))
  },
  component: Cylinder,
})
