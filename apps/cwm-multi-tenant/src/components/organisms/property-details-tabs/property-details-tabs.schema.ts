import i18n from '@roar/locales/src/i18n'

export const PropertyDetailsTabsSchema = (t: (typeof i18n)['t']) => [
  {
    title: t('property_details.information'),
    id: 1,
  },
  {
    title: t('keys'),
    id: 2,
  },
  {
    title: t('cylinders'),
    id: 3,
  },
  {
    title: t('property_details.events'),
    id: 4,
  },
]
