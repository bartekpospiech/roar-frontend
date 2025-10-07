import i18n from '@roar/locales/src/i18n'

export const PropertyDetailsTabsSchema = (t: (typeof i18n)['t'], managedByTenant?: boolean) => [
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
    disabled: managedByTenant,
    tooltipText: t('property_details.cylinders_tab_tooltip', { ns: 'properties' }),
  },
]
