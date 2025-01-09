import i18n from '@roar/locales/src/i18n'

export const KeyDetailsTabsSchema = (t: (typeof i18n)['t']) => [
  {
    title: t('property_details.information'),
    id: 1,
  },
  {
    title: 'Accesses',
    id: 2,
  },
  {
    title: 'Time settings',
    id: 3,
  },
  {
    title: 'Update history',
    id: 4,
  },
  {
    title: 'Audit trail',
    id: 5,
  },
  {
    title: 'Events',
    id: 6,
  },
]
