import { fetchSystemInfoLoader } from '@roar/api'
import { Flex, Spinner, Stack } from '@roar/ui'
import { createFileRoute } from '@tanstack/react-router'

import { AuthFooter, AuthForm, AuthLayout, AuthTitle } from '@/components'
import { PublicRoute } from '@/utils'

const Index = () => {
  return (
    <AuthLayout>
      <PublicRoute>
        <Flex as="main" align="start" h="full" direction="column" justifyContent="center">
          <Stack mx="auto" maxW="md" gap={{ md: 4, xl: 8 }}>
            <AuthTitle />
            <AuthForm />
            <AuthFooter />
          </Stack>
        </Flex>
      </PublicRoute>
    </AuthLayout>
  )
}

export const Route = createFileRoute('/')({
  component: Index,
  pendingComponent: () => <Spinner size="xs" m={4} color="primary.default" data-testid="auth-pending" />,
  loader: fetchSystemInfoLoader,
})
