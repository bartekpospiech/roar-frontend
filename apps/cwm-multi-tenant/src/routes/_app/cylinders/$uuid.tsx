import { NotFoundError, PermissionLevel, singleCylinderQuery } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading } from '@roar/ui'
import { useSuspenseQuery } from '@tanstack/react-query'
import { createFileRoute, notFound, redirect, useParams } from '@tanstack/react-router'
import z from 'zod'

import { CylinderDetailsTabs, NotFoundPage } from '@/components'

const Cylinder = () => {
  const { t } = useTranslation()
  const { uuid } = useParams({
    from: '/_app/cylinders/$uuid',
  })
  const {
    data: { name, marking },
  } = useSuspenseQuery(singleCylinderQuery(uuid))

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          { label: t('home'), to: '/dashboard' },
          { label: t('cylinders'), to: '/cylinders' },
          { label: t('cylinder_details') },
        ]}
      />
      <Heading as="h1" fontSize="xl" mt={4}>
        {name ? `${marking} - ${name}` : marking}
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
    try {
      await queryClient.fetchQuery(singleCylinderQuery(uuid))
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw notFound()
      }
    }
  },
  component: Cylinder,
  notFoundComponent: () => <NotFoundPage insideLayout />,
})
