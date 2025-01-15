import i18n from '@roar/locales/src/i18n'

export const CylinderDetailsTabsSchema = (t: (typeof i18n)['t']) => [
  {
    title: t('information'),
    id: 1,
  },
  {
    title: t('accesses'),
    id: 2,
  },
  {
    title: t('update_history'),
    id: 3,
  },
  {
    title: t('audit_trail'),
    id: 4,
  },
  {
    title: t('events'),
    id: 5,
  },
]
