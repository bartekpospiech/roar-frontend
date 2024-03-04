import { Container } from '@roar/ui'

import { SystemSettingsHeader, SystemSettingsTabs } from '@/components'

const SystemSettings = () => (
  <Container p={10}>
    <SystemSettingsHeader />
    <SystemSettingsTabs />
  </Container>
)

export default SystemSettings
