import i18n from '@roar/locales/src/i18n'
import { CylinderColumn, KeyColumn, PropertyColumn } from './table-column.enum'

export const propertyFilterOptions = (t: (typeof i18n)['t']) => [
  {
    id: crypto.randomUUID(),
    label: t('status'),
    name: PropertyColumn.STATUS,
    values: [
      { id: crypto.randomUUID(), label: t('in_stock'), value: 'IN_STOCK' },
      { id: crypto.randomUUID(), label: t('handed_out'), value: 'HANDED_OUT' },
    ],
  },
]

export const keyFilterOptions = (t: (typeof i18n)['t']) => [
  {
    id: crypto.randomUUID(),
    label: t('key_type'),
    name: KeyColumn.TYPE,
    values: [
      { id: crypto.randomUUID(), label: t('dynamic'), value: 'DYNAMIC' },
      { id: crypto.randomUUID(), label: t('quartz'), value: 'QUARTZ' },
    ],
  },
  {
    id: crypto.randomUUID(),
    label: t('status'),
    name: KeyColumn.STATUS,
    values: [
      { id: crypto.randomUUID(), label: t('in_stock'), value: 'IN_STOCK' },
      { id: crypto.randomUUID(), label: t('lost'), value: 'LOST' },
      { id: crypto.randomUUID(), label: t('broken'), value: 'BROKEN' },
      { id: crypto.randomUUID(), label: t('handed_out'), value: 'HANDED_OUT' },
    ],
  },
]

export const cylinderFilterOptions = (t: (typeof i18n)['t']) => [
  {
    id: crypto.randomUUID(),
    label: t('status'),
    name: CylinderColumn.STATUS,
    values: [
      { id: crypto.randomUUID(), label: t('installed'), value: 'INSTALLED' },
      { id: crypto.randomUUID(), label: t('in_stock'), value: 'IN_STOCK' },
      { id: crypto.randomUUID(), label: t('broken'), value: 'BROKEN' },
    ],
  },
]

export const keyholderFilterOptions = (t: (typeof i18n)['t']) => [
  {
    id: crypto.randomUUID(),
    label: t('status'),
    name: 'STATUS',
    values: [{ id: crypto.randomUUID(), label: t('show_deactivated'), value: 'DEACTIVATED' }],
  },
]
