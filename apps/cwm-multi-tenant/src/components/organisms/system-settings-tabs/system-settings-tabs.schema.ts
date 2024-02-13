import i18n from '@roar/locales/src/i18n'

export const systemSettingsTabsSchema = (t: (typeof i18n)['t']) => [
  {
    title: t('system_settings.system'),
    id: 1,
  },
  {
    title: t('system_settings.cliq_remote'),
    id: 2,
  },
  {
    title: t('system_settings.key_settings'),
    id: 3,
  },
  {
    title: t('system_settings.administration'),
    id: 4,
  },
  {
    title: t('system_settings.notifications'),
    id: 5,
  },
]
