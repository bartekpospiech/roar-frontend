import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'

import { AdministartionTab, CliqRemoteTab, KeySettingsTab, NotificationsTab, SystemTab } from '@/components'

import { systemSettingsTabsSchema } from './system-settings-tabs.schema'

export const SystemSettingsTabs = () => {
  const { t } = useTranslation()
  return (
    <Tabs tabs={systemSettingsTabsSchema(t)} size="md" mt={10} variant="line" isLazy={true} lazyBehavior="unmount">
      <SystemTab />
      <CliqRemoteTab />
      <KeySettingsTab />
      <AdministartionTab />
      <NotificationsTab />
    </Tabs>
  )
}
