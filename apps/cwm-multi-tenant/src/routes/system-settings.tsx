import { Breadcrumb, Container, Spinner } from '@roar/ui'
import { QueryClient } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

import { Layout, SystemSettingsEditHeader, SystemSettingsHeader, SystemSettingsTabs } from '@/components'
import { queryKeys } from '@/hooks'
import { ProtectedRoute, requiredPermissions } from '@/utils'

const SystemSettings = () => {
  const [settingsEditMode, setSettingsEditMode] = useState(false)
  return (
    <Layout>
      <ProtectedRoute requiredPermissions={requiredPermissions.SYSTEM_SETTING}>
        <Container p={4}>
          <Breadcrumb paths={[{ label: 'system settings', link: 'system-settings' }]} />
          {settingsEditMode ? (
            <SystemSettingsEditHeader onCancel={() => setSettingsEditMode(false)} />
          ) : (
            <SystemSettingsHeader onEdit={() => setSettingsEditMode(true)} />
          )}
          <SystemSettingsTabs settingsEditMode={settingsEditMode} />
        </Container>
      </ProtectedRoute>
    </Layout>
  )
}

export const Route = createFileRoute('/system-settings')({
  component: SystemSettings,
  pendingComponent: () => <Spinner size="xs" m={4} color="primary.default" data-testid="system-settings-pending" />,
  loader: async ({ context }) => {
    const { queryClient } = context as { queryClient: QueryClient }
    await queryClient.prefetchQuery({ queryKey: [queryKeys.GET_SYSTEM_SETTINGS] })
  },
})
