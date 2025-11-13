import { PermissionLevel, systemSettingsQuery } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Breadcrumb, Container } from '@roar/ui'
import { createFileRoute, redirect } from '@tanstack/react-router'
import { useState } from 'react'

import { SystemSettingsEditHeader, SystemSettingsHeader, SystemSettingsTabs } from '@/components'

const SystemSettings = () => {
  const [settingsEditMode, setSettingsEditMode] = useState(false)
  const { t } = useTranslation()

  return (
    <Container p={4}>
      <Breadcrumb
        paths={[
          {
            label: t('dashboard'),
            to: '/dashboard',
          },
          {
            label: t('system_settings'),
          },
        ]}
      />
      {settingsEditMode ? (
        <SystemSettingsEditHeader onCancel={() => setSettingsEditMode(false)} />
      ) : (
        <SystemSettingsHeader onEdit={() => setSettingsEditMode(true)} />
      )}
      <SystemSettingsTabs settingsEditMode={settingsEditMode} />
    </Container>
  )
}

export const Route = createFileRoute('/_app/system-settings')({
  beforeLoad: ({ context }) => {
    if (!context.user.hasPermissions('SYSTEM_SETTING', PermissionLevel.FULL)) {
      throw redirect({
        to: '/no-access',
      })
    }
  },
  loader: async ({ context: { queryClient } }) => {
    await queryClient.prefetchQuery(systemSettingsQuery())
  },
  component: SystemSettings,
})
