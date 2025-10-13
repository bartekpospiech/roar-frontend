import { useTranslation } from '@roar/locales'
import { Box, Container, Flex, Heading, Spinner } from '@roar/ui'
import { createFileRoute } from '@tanstack/react-router'

import type { QueryClient } from '@tanstack/react-query'

import { Layout, Notifications, Shortcuts } from '@/components'
import { queryKeys } from '@/hooks'
import { ProtectedRoute, requiredPermissions } from '@/utils'

const LandingPage = () => {
  const { t } = useTranslation()

  return (
    <Layout>
      <ProtectedRoute requiredPermissions={requiredPermissions.DASHBOARD}>
        <Container py={10} px={4} data-testid="dashboard">
          <Flex h="full" gap="8">
            <Box flexShrink={1}>
              <Heading size="3xl" color="primary.default" mt={10}>
                {t('welcome_CWM')}
              </Heading>
              <Shortcuts />
            </Box>
            <Notifications />
          </Flex>
        </Container>
      </ProtectedRoute>
    </Layout>
  )
}
export const Route = createFileRoute('/dashboard')({
  component: LandingPage,
  pendingComponent: () => <Spinner size="xs" m={4} color="primary.default" data-testid="dashboard-pending" />,
  loader: async ({ context }) => {
    const { queryClient } = context as { queryClient: QueryClient }
    await Promise.all([
      queryClient.prefetchQuery({ queryKey: [queryKeys.GET_SYSTEM_SESSION] }),
      queryClient.prefetchQuery({ queryKey: [queryKeys.NOTIFICATIONS] }),
      queryClient.prefetchQuery({ queryKey: [queryKeys.LOCALPD] }),
    ])
  },
  shouldReload: () => false,
})
