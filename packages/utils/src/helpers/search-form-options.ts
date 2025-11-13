import i18n from '@roar/locales/src/i18n'

export const propertySearchOptions = (t: (typeof i18n)['t']) => [
  { id: crypto.randomUUID(), label: t('searchForm.identifier'), value: 'IDENTIFIER' },
  { id: crypto.randomUUID(), label: t('searchForm.name'), value: 'NAME' },
  { id: crypto.randomUUID(), label: t('searchForm.city'), value: 'CITY' },
  { id: crypto.randomUUID(), label: t('searchForm.location'), value: 'LOCATION' },
  { id: crypto.randomUUID(), label: t('searchForm.street'), value: 'STREET' },
  { id: crypto.randomUUID(), label: t('searchForm.zip_code'), value: 'ZIP_CODE' },
]

export const keySearchOptions = (t: (typeof i18n)['t']) => [
  { id: crypto.randomUUID(), label: t('searchForm.name'), value: 'NAME' },
  { id: crypto.randomUUID(), label: t('searchForm.marking'), value: 'MARKING' },
  { id: crypto.randomUUID(), label: t('searchForm.key_holder'), value: 'KEYHOLDER' },
]

export const cylinderSearchOptions = (t: (typeof i18n)['t']) => [
  { id: crypto.randomUUID(), label: t('searchForm.name'), value: 'NAME' },
  { id: crypto.randomUUID(), label: t('searchForm.marking'), value: 'MARKING' },
  { id: crypto.randomUUID(), label: t('searchForm.location'), value: 'LOCATION' },
  { id: crypto.randomUUID(), label: t('searchForm.group'), value: 'GROUP' },
]
