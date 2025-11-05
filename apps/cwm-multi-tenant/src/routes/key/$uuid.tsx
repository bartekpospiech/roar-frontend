import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container, Heading, Spinner } from '@roar/ui'
import { createFileRoute, useParams } from '@tanstack/react-router'

import type { QueryClient } from '@tanstack/react-query'

import { KeyDetailsTabs, Layout } from '@/components'
import { queryKeys, useSingleKey } from '@/hooks'
import { ProtectedRoute, requiredPermissions } from '@/utils'

const Key = () => {
  const { t } = useTranslation('keys')
  const { uuid } = useParams({
    from: '/key/$uuid',
  })
  const { data } = useSingleKey({ uuid: uuid })

  return (
    <Layout>
      <ProtectedRoute requiredPermissions={requiredPermissions.KEY}>
        <Container p={4}>
          <Breadcrumb
            paths={[
              { label: 'key list', link: 'keys' },
              { label: 'key information', link: null },
            ]}
          />
          <Heading as="h1" fontSize="xl" mt={4}>
            {t('key_details')} - {data.marking}
          </Heading>
          <KeyDetailsTabs />
        </Container>
      </ProtectedRoute>
    </Layout>
  )
}

export const Route = createFileRoute('/key/$uuid')({
  component: Key,
  pendingComponent: () => <Spinner size="xs" m={4} color="primary.default" data-testid="key-pending" />,
  loader: async ({ context, params }) => {
    const { queryClient } = context as { queryClient: QueryClient }
    const { uuid } = params
    await queryClient.prefetchQuery({ queryKey: [queryKeys.KEY, uuid] })
  },
})
