import { Breadcrumb, Container } from '@roar/ui'
import { useState } from 'react'

import { SystemSettingsEditHeader, SystemSettingsHeader, SystemSettingsTabs } from '@/components'

const SystemSettings = () => {
  const [settingsEditMode, setSettingsEditMode] = useState(false)
  return (
    <Container p={4}>
      <Breadcrumb paths={[{ label: 'system settings', link: 'system-settings' }]} />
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
