import { Container } from '@roar/ui'

import { SystemSettingsHeader, SystemSettingsTabs } from '@/components'

export const SystemSettings = () => (
  <Container p={10}>
    <SystemSettingsHeader />
    <SystemSettingsTabs />
  </Container>
)
