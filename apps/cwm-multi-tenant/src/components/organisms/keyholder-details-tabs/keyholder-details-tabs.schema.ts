import i18n from '@roar/locales/src/i18n'

export const keyholderDetailsTabsSchema = (t: (typeof i18n)['t']) => [
  {
    title: t('information'),
    id: 1,
  },
  {
    title: t('keys'),
    id: 2,
  },
  {
    title: t('events'),
    id: 3,
  },
]
