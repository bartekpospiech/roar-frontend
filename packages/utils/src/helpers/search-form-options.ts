import i18n from '@roar/locales/src/i18n'

export const propertySearchOptions = (t: (typeof i18n)['t']) => [
  { id: crypto.randomUUID(), label: t('property_search_form.identifier'), value: 'IDENTIFIER' },
  { id: crypto.randomUUID(), label: t('property_search_form.name'), value: 'NAME' },
  { id: crypto.randomUUID(), label: t('property_search_form.city'), value: 'CITY' },
  { id: crypto.randomUUID(), label: t('property_search_form.location'), value: 'LOCATION' },
  { id: crypto.randomUUID(), label: t('property_search_form.street'), value: 'STREET' },
  { id: crypto.randomUUID(), label: t('property_search_form.zip_code'), value: 'ZIP_CODE' },
]

export const keySearchOptions = (t: (typeof i18n)['t']) => [
  { id: crypto.randomUUID(), label: t('keys_search_form.name'), value: 'NAME' },
  { id: crypto.randomUUID(), label: t('keys_search_form.marking'), value: 'MARKING' },
  { id: crypto.randomUUID(), label: t('keys_search_form.key_holder'), value: 'KEYHOLDER' },
]

export const cylinderSearchOptions = (t: (typeof i18n)['t']) => [
  { id: crypto.randomUUID(), label: t('cylinders_search_form.name'), value: 'NAME' },
  { id: crypto.randomUUID(), label: t('cylinders_search_form.marking'), value: 'MARKING' },
  { id: crypto.randomUUID(), label: t('cylinders_search_form.location'), value: 'LOCATION' },
  { id: crypto.randomUUID(), label: t('cylinders_search_form.group'), value: 'GROUP' },
]
