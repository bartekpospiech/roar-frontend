import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'

import { AdministartionTab, KeySettingsTab, NotificationsTab, SystemTab } from '@/components'

import { systemSettingsTabsSchema } from './system-settings-tabs.schema'

export const SystemSettingsTabs = (): JSX.Element => {
  const { t } = useTranslation('settings')
  return (
    <Tabs tabs={systemSettingsTabsSchema(t)} size="md" mt={10} variant="line" isLazy={true} lazyBehavior="unmount">
      <SystemTab />
      <KeySettingsTab />
      <AdministartionTab />
      <NotificationsTab />
    </Tabs>
  )
}
