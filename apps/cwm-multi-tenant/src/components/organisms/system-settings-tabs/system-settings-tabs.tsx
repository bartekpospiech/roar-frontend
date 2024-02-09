import { useTranslation } from '@roar/locales'
import { Box, Tabs } from '@roar/ui'

import { systemSettingsTabsSchema } from './system-settings-tabs.schema'

export const SystemSettingsTabs = () => {
  const { t } = useTranslation()
  return (
    <Tabs tabs={systemSettingsTabsSchema(t)} size="md" mt={10} variant="line">
      <Box>{t('system_settings.system')}</Box>
      <Box>{t('system_settings.cliq_remote')}</Box>
      <Box>{t('system_settings.key_settings')}</Box>
      <Box>{t('system_settings.administration')}</Box>
    </Tabs>
  )
}
