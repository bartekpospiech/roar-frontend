import { Container } from '@roar/ui'

import { SystemSettingsHeader, SystemSettingsTabs } from '@/components'

const SystemSettings = (): JSX.Element => (
  <Container p={10}>
    <SystemSettingsHeader />
    <SystemSettingsTabs />
  </Container>
)

export default SystemSettings
