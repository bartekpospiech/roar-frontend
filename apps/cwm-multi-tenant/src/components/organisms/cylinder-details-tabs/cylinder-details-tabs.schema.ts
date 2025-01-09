import i18n from '@roar/locales/src/i18n'

export const CylinderDetailsTabsSchema = (t: (typeof i18n)['t']) => [
  {
    title: t('Information'),
    id: 1,
  },
  {
    title: t('Accesses'),
    id: 2,
  },
  {
    title: t('Update history'),
    id: 3,
  },
  {
    title: t('Audit trail'),
    id: 4,
  },
  {
    title: t('Events'),
    id: 5,
  },
]
