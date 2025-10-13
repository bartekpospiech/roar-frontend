import { createFileRoute } from '@tanstack/react-router'

import { Layout, PrivacyStatement } from '@/components'
import { ProtectedRoute, requiredPermissions } from '@/utils'

const RouteComponent = () => {
  return (
    <Layout>
      <ProtectedRoute requiredPermissions={requiredPermissions.DASHBOARD}>
        <PrivacyStatement />
      </ProtectedRoute>
    </Layout>
  )
}

export const Route = createFileRoute('/privacy-statement')({
  component: RouteComponent,
})
