import { atom } from 'recoil'

export type SystemSettingsStoreProps = {
  handOutRevalidation: boolean
  pinValidation: boolean
  revalidationInterval: {
    minutes: number
    hours: number
    days: number
  }
  pinValidationInterval: {
    minutes: number
    hours: number
    days: number
  }
  validity: string
  timeUntilHandIn: number
  validityTime: number
  overdueKey: number
  removeAuditTrails: number
  printReceipts: string
  deletePerson: string
  userLanguage: string | null
  csvDelimiter: string | null
  externalLinksRoot: string
  collectLoginDate: boolean
}

export const systemSettingsStore = atom<SystemSettingsStoreProps>({
  key: 'systemSettings',
  default: {
    handOutRevalidation: false,
    pinValidation: false,
    revalidationInterval: {
      minutes: 0,
      hours: 0,
      days: 0,
    },
    pinValidationInterval: {
      minutes: 0,
      hours: 0,
      days: 0,
    },
    validity: 'always',
    timeUntilHandIn: 0,
    validityTime: 0,
    overdueKey: 0,
    removeAuditTrails: 0,
    printReceipts: 'separately',
    deletePerson: 'permanently',
    userLanguage: null,
    csvDelimiter: null,
    externalLinksRoot: '',
    collectLoginDate: false,
  },
})
