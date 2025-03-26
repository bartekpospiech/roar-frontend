import { LoggedInAdministrator, Permissions } from '@roar/api'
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

export const permissionStore = atom<Permissions>({
  key: 'permissions',
  default: {
    CYLINDER: 'NONE',
    KEY: 'NONE',
    KEY_AUTHORISATION: 'NONE',
    CYLINDER_AUTHORISATION: 'NONE',
    PROGRAMMING: 'NONE',
    EMPLOYEE: 'NONE',
    VISITOR: 'NONE',
    HAND_IN_HAND_OUT: 'NONE',
    AUDIT_TRAIL: 'NONE',
    APPROVAL: 'NONE',
    REMOTE_PD: 'NONE',
    SYSTEM_SETTING: 'NONE',
    MAINTENANCE: 'NONE',
    FIRMWARE: 'NONE',
    IMPORT_EMPLOYEES: 'NONE',
    SYSTEM_STATUS: 'NONE',
    STATISTICS: 'NONE',
    SCHEDULE_TEMPLATE: 'NONE',
    RECEIPT_TEMPLATE: 'NONE',
    CKEY: 'NONE',
    ROLE: 'NONE',
    DOMAIN: 'NONE',
    ACCESS_PROFILE: 'NONE',
    ACCESS_PROFILE_AUTHORISATION: 'NONE',
    FLEXIBLE_REVALIDATION: 'NONE',
    TEMPORARY_ACCESS_GROUP: 'NONE',
    KEY_VALIDITY: 'NONE',
    KEY_SCHEDULE_BY_TEMPLATE: 'NONE',
    KEY_SCHEDULE: 'NONE',
    AUTOMATIC_AUDIT_TRAIL: 'NONE',
    KEY_HOLDER_DEACTIVATION: 'NONE',
    LDAP_INTEGRATION: 'NONE',
    CKEY_HAND_IN_HAND_OUT: 'NONE',
    KEY_UPDATE_HISTORY: 'NONE',
  },
})

export const administartorStore = atom<LoggedInAdministrator>({
  key: 'administartor',
  default: {
    userAccount: {
      displayName: '',
      uuid: '',
    },
  },
})
