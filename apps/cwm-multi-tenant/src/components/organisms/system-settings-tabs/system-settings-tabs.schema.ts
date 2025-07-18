import i18n from '@roar/locales/src/i18n'

export const systemSettingsTabsSchema = (t: (typeof i18n)['t']) => [
  {
    title: t('system_settings.system'),
    id: 'system_settings_system_tab',
  },
  {
    title: t('system_settings.cliq_remote'),
    id: 'settings_cliq_remote_tab',
  },
  {
    title: t('system_settings.key_settings'),
    id: 'system_settings_key_tab',
  },
  {
    title: t('system_settings.administration'),
    id: 'system_settings_administration_tab',
  },
]
