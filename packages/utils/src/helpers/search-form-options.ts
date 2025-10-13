import i18n from '@roar/locales/src/i18n'

export const propertySearchOptions = (t: (typeof i18n)['t']) => [
  { label: t('searchForm.identifier'), id: 'identifier', value: 'identifier' },
  { label: t('searchForm.name'), id: 'name', value: 'name' },
  { label: t('searchForm.city'), id: 'city', value: 'city' },
  { label: t('searchForm.location'), id: 'location', value: 'location' },
  { label: t('searchForm.street'), id: 'street', value: 'street' },
  { label: t('searchForm.zip_code'), id: 'zipcode', value: 'zipcode' },
]

export const keySearchOptions = (t: (typeof i18n)['t']) => [
  { label: t('searchForm.name'), id: 'name', value: 'name' },
  { label: t('searchForm.marking'), id: 'marking', value: 'marking' },
  { label: t('searchForm.key_holder'), id: 'keyholder', value: 'keyholder' },
]

export const cylinderSearchOptions = (t: (typeof i18n)['t']) => [
  { label: t('searchForm.name'), id: 'name', value: 'name' },
  { label: t('searchForm.marking'), id: 'marking', value: 'marking' },
  { label: t('searchForm.location'), id: 'location', value: 'location' },
  { label: t('searchForm.group'), id: 'group', value: 'group' },
]
