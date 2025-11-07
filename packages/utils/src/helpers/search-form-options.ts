import i18n from '@roar/locales/src/i18n'

export const propertySearchOptions = (t: (typeof i18n)['t']) => [
  { label: t('property_search_form.identifier'), id: 'identifier', value: 'identifier' },
  { label: t('property_search_form.name'), id: 'name', value: 'name' },
  { label: t('property_search_form.city'), id: 'city', value: 'city' },
  { label: t('property_search_form.location'), id: 'location', value: 'location' },
  { label: t('property_search_form.street'), id: 'street', value: 'street' },
  { label: t('property_search_form.zip_code'), id: 'zipcode', value: 'zipcode' },
]

export const keySearchOptions = (t: (typeof i18n)['t']) => [
  { label: t('keys_search_form.name'), id: 'name', value: 'name' },
  { label: t('keys_search_form.marking'), id: 'marking', value: 'marking' },
  { label: t('keys_search_form.key_holder'), id: 'keyholder', value: 'keyholder' },
]

export const cylinderSearchOptions = (t: (typeof i18n)['t']) => [
  { label: t('cylinders_search_form.name'), id: 'name', value: 'name' },
  { label: t('cylinders_search_form.marking'), id: 'marking', value: 'marking' },
  { label: t('cylinders_search_form.location'), id: 'location', value: 'location' },
  { label: t('cylinders_search_form.group'), id: 'group', value: 'group' },
]
