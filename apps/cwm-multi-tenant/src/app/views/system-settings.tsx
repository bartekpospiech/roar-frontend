import { Breadcrumb, Container } from '@roar/ui'
import { createBreadcrumbPaths } from '@roar/utils'
import { useState } from 'react'
import { useLocation } from 'react-router'

import { SystemSettingsEditHeader, SystemSettingsHeader, SystemSettingsTabs } from '@/components'

const SystemSettings = (): React.JSX.Element => {
  const { pathname } = useLocation()
  const [settingsEditMode, setSettingsEditMode] = useState(false)
  return (
    <Container p={4}>
      <Breadcrumb paths={createBreadcrumbPaths(pathname)} />
      {settingsEditMode ? (
        <SystemSettingsEditHeader onCancel={() => setSettingsEditMode(false)} />
      ) : (
        <SystemSettingsHeader onEdit={() => setSettingsEditMode(true)} />
      )}
      <SystemSettingsTabs settingsEditMode={settingsEditMode} />
    </Container>
  )
}

export default SystemSettings
