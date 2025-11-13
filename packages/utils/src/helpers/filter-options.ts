import i18n from '@roar/locales/src/i18n'

export const propertyFilterOptions = (t: (typeof i18n)['t']) => [
  {
    id: crypto.randomUUID(),
    label: t('status', { ns: 'properties' }),
    name: 'STATUS',
    values: [
      { id: crypto.randomUUID(), label: t('in_stock', { ns: 'keys' }), value: 'IN_STOCK' },
      { id: crypto.randomUUID(), label: t('handed_out', { ns: 'keys' }), value: 'HANDED_OUT' },
    ],
  },
]

export const keyFilterOptions = (t: (typeof i18n)['t']) => [
  {
    id: crypto.randomUUID(),
    label: t('key_type', { ns: 'keys' }),
    name: 'TYPE',
    values: [
      { id: crypto.randomUUID(), label: t('dynamic', { ns: 'keys' }), value: 'DYNAMIC' },
      { id: crypto.randomUUID(), label: t('quartz', { ns: 'keys' }), value: 'QUARTZ' },
    ],
  },
  {
    id: crypto.randomUUID(),
    label: t('status', { ns: 'keys' }),
    name: 'STATUS',
    values: [
      { id: crypto.randomUUID(), label: t('in_stock', { ns: 'keys' }), value: 'IN_STOCK' },
      { id: crypto.randomUUID(), label: t('lost', { ns: 'keys' }), value: 'LOST' },
      { id: crypto.randomUUID(), label: t('broken', { ns: 'keys' }), value: 'BROKEN' },
      { id: crypto.randomUUID(), label: t('handed_out', { ns: 'keys' }), value: 'HANDED_OUT' },
    ],
  },
]

export const cylinderFilterOptions = (t: (typeof i18n)['t']) => [
  {
    id: crypto.randomUUID(),
    label: t('status', { ns: 'cylinders' }),
    name: 'STATUS',
    values: [
      { id: crypto.randomUUID(), label: t('installed', { ns: 'cylinders' }), value: 'INSTALLED' },
      { id: crypto.randomUUID(), label: t('in_stock', { ns: 'cylinders' }), value: 'IN_STOCK' },
      { id: crypto.randomUUID(), label: t('broken', { ns: 'cylinders' }), value: 'BROKEN' },
    ],
  },
]
