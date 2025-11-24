import i18n from '@roar/locales/src/i18n'
import { CylinderColumn, KeyColumn, PropertyColumn } from './table-column.enum'

export const propertySearchOptions = (t: (typeof i18n)['t']) => [
  { id: crypto.randomUUID(), label: t('property_search_form.identifier'), value: PropertyColumn.IDENTIFIER },
  { id: crypto.randomUUID(), label: t('property_search_form.name'), value: PropertyColumn.NAME },
  { id: crypto.randomUUID(), label: t('property_search_form.city'), value: PropertyColumn.CITY },
  { id: crypto.randomUUID(), label: t('property_search_form.location'), value: PropertyColumn.LOCATION },
  { id: crypto.randomUUID(), label: t('property_search_form.street'), value: PropertyColumn.STREET },
  { id: crypto.randomUUID(), label: t('property_search_form.zip_code'), value: PropertyColumn.ZIP_CODE },
]

export const keySearchOptions = (t: (typeof i18n)['t']) => [
  { id: crypto.randomUUID(), label: t('keys_search_form.name'), value: KeyColumn.NAME },
  { id: crypto.randomUUID(), label: t('keys_search_form.marking'), value: KeyColumn.MARKING },
  { id: crypto.randomUUID(), label: t('keys_search_form.assigned_to'), value: KeyColumn.HANDED_OUT },
]

export const cylinderSearchOptions = (t: (typeof i18n)['t']) => [
  { id: crypto.randomUUID(), label: t('cylinders_search_form.name'), value: CylinderColumn.NAME },
  { id: crypto.randomUUID(), label: t('cylinders_search_form.marking'), value: CylinderColumn.MARKING },
  { id: crypto.randomUUID(), label: t('cylinders_search_form.location'), value: CylinderColumn.LOCATION },
  { id: crypto.randomUUID(), label: t('cylinders_search_form.group'), value: CylinderColumn.GROUP },
]
