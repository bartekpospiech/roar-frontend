import { Container } from '@roar/ui-v2'

import { SystemSettingsHeader, SystemSettingsTabs } from '@/components'

const SystemSettings = (): JSX.Element => (
  <Container p={10}>
    <SystemSettingsHeader />
    <SystemSettingsTabs />
  </Container>
)

export default SystemSettings
