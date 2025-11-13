import { systemSettingsQuery } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Tabs } from '@roar/ui'
import { useSuspenseQuery } from '@tanstack/react-query'

import {
  AdministrationEditTab,
  AdministrationTab,
  CLIQRemoteEditTab,
  CLIQRemoteTab,
  KeySettingsEditTab,
  KeySettingsTab,
  SystemEditTab,
  SystemTab,
} from '@/components'

import { systemSettingsTabsSchema } from './system-settings-tabs.schema'

export const SystemSettingsTabs = ({ settingsEditMode }: { settingsEditMode: boolean }) => {
  const { t } = useTranslation('settings')
  const { data } = useSuspenseQuery(systemSettingsQuery())

  const tabs = settingsEditMode
    ? [
        <SystemEditTab key="system" />,
        data.remoteSettings && <CLIQRemoteEditTab key="cliq-remote" />,
        data.keySettings && <KeySettingsEditTab key="key" />,
        data.administrationSettings && <AdministrationEditTab key="admin" />,
      ].filter(Boolean)
    : [
        <SystemTab
          key="system"
          general={data.generalSettings}
          notification={data.notificationSettings}
          remote={data.remoteSettings}
          wallPDGeneration2Settings={data.wallPDGeneration2_802_1x_authenticationSettings}
          administration={data.administrationSettings}
        />,
        data.remoteSettings && <CLIQRemoteTab key="cliq-remote" data={data.remoteSettings} />,
        data.keySettings && <KeySettingsTab key="key" data={data.keySettings} />,
        data.administrationSettings && <AdministrationTab key="admin" data={data.administrationSettings} />,
      ].filter(Boolean)

  return (
    <Tabs tabs={systemSettingsTabsSchema(t)} defaultValue="0" mt={4} lazyMount unmountOnExit>
      {tabs}
    </Tabs>
  )
}
