import i18n from '@roar/locales/src/i18n'
import { CylinderColumn, KeyColumn, KeyholderColumn, PropertyColumn } from './table-column.enum'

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

export const keyholderSearchOptions = (t: (typeof i18n)['t']) => [
  { id: crypto.randomUUID(), label: t('keyholder_search_form.identifier'), value: KeyholderColumn.IDENTIFIER },
  { id: crypto.randomUUID(), label: t('keyholder_search_form.first_name'), value: KeyholderColumn.FIRSTNAME },
  { id: crypto.randomUUID(), label: t('keyholder_search_form.last_name'), value: KeyholderColumn.LASTNAME },
  { id: crypto.randomUUID(), label: t('keyholder_search_form.company'), value: KeyholderColumn.COMPANY },
  { id: crypto.randomUUID(), label: t('keyholder_search_form.department'), value: KeyholderColumn.DEPARTMENT },
  { id: crypto.randomUUID(), label: t('keyholder_search_form.location'), value: KeyholderColumn.LOCATION },
  { id: crypto.randomUUID(), label: t('keyholder_search_form.street'), value: KeyholderColumn.STREET },
  { id: crypto.randomUUID(), label: t('keyholder_search_form.zip_code'), value: KeyholderColumn.ZIP_CODE },
  { id: crypto.randomUUID(), label: t('keyholder_search_form.city'), value: KeyholderColumn.CITY },
  { id: crypto.randomUUID(), label: t('keyholder_search_form.phone'), value: KeyholderColumn.PHONE },
  { id: crypto.randomUUID(), label: t('keyholder_search_form.email'), value: KeyholderColumn.EMAIL },
]
