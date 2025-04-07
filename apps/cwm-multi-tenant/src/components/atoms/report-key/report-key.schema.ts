import i18n from '@roar/locales/src/i18n'

export enum ReportKey {
  FOUND = 'report_key_found',
  LOST = 'report_key_lost',
  BROKEN = 'report_key_broken',
  OPERATIONAL = 'report_key_operational',
}

export const reportKeyOptions = (t: typeof i18n.t) => [
  {
    label: t('report_key_found.label'),
    id: crypto.randomUUID(),
    value: ReportKey.FOUND,
  },
  {
    label: t('report_key_lost.label'),
    id: crypto.randomUUID(),
    value: ReportKey.LOST,
  },
  {
    label: t('report_key_broken.label'),
    id: crypto.randomUUID(),
    value: ReportKey.BROKEN,
  },
  {
    label: t('report_key_operational.label'),
    id: crypto.randomUUID(),
    value: ReportKey.OPERATIONAL,
  },
]

export const reportKeyDialogMap = (t: typeof i18n.t) => ({
  [ReportKey.FOUND]: {
    title: t('report_key_found.dialog_title'),
    description: t('report_key_found.dialog_description'),
  },
  [ReportKey.LOST]: {
    title: t('report_key_lost.dialog_title'),
    description: t('report_key_lost.dialog_description'),
  },
  [ReportKey.BROKEN]: {
    title: t('report_key_broken.dialog_title'),
    description: t('report_key_broken.dialog_description'),
  },
  [ReportKey.OPERATIONAL]: {
    title: t('report_key_operational.dialog_title'),
    description: t('report_key_operational.dialog_description'),
  },
})
