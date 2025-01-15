import i18n from '@roar/locales/src/i18n'

export const KeyDetailsTabsSchema = (t: (typeof i18n)['t']) => [
  {
    title: t('information'),
    id: 1,
  },
  {
    title: t('accesses'),
    id: 2,
  },
  {
    title: t('time_settings'),
    id: 3,
  },
  {
    title: t('update_history'),
    id: 4,
  },
  {
    title: t('audit_trail'),
    id: 5,
  },
  {
    title: t('events'),
    id: 6,
  },
]
