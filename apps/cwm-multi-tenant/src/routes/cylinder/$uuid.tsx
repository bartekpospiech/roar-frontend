import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading, Spinner } from '@roar/ui'
import { QueryClient } from '@tanstack/react-query'
import { createFileRoute, useParams } from '@tanstack/react-router'

import { CylinderDetailsTabs, Layout } from '@/components'
import { queryKeys, useSingleCylinder } from '@/hooks'
import { ProtectedRoute, requiredPermissions } from '@/utils'

const Cylinder = () => {
  const { t } = useTranslation('cylinders')
  const { uuid } = useParams({
    from: '/cylinder/$uuid',
  })
  const { data } = useSingleCylinder({ uuid: uuid })

  return (
    <Layout>
      <ProtectedRoute requiredPermissions={requiredPermissions.CYLINDER}>
        <Container p={4}>
          <Breadcrumb
            paths={[
              { label: 'cylinder list', link: 'cylinders' },
              { label: 'cylinder information', link: null },
            ]}
          />
          <Heading as="h1" fontSize="xl" mt={4}>
            {t('cylinder_details')} - {data.marking}
          </Heading>
          <CylinderDetailsTabs />
        </Container>
      </ProtectedRoute>
    </Layout>
  )
}

export const Route = createFileRoute('/cylinder/$uuid')({
  component: Cylinder,
  pendingComponent: () => <Spinner size="xs" m={4} color="primary.default" data-testid="cylinder-pending" />,
  loader: async ({ context, params }) => {
    const { queryClient } = context as { queryClient: QueryClient }
    const { uuid } = params
    await queryClient.prefetchQuery({ queryKey: [queryKeys.CYLINDER, uuid] })
  },
})
