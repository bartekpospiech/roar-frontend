import { addMinutes, formatDistanceToNow } from 'date-fns'

type NotificationType = {
  notifications: {
    code:
      | 'SYSTEM_IMPORT_FINISHED'
      | 'SYSTEM_READY_TO_UNLOCK'
      | 'SYSTEM_LOCKED'
      | 'LICENSE_MISSING'
      | 'LICENSE_EXPIRED_SOFT'
      | 'LICENSE_EXPIRED_HARD'
      | 'LICENSE_INCOMPATIBLE'
      | 'SYSTEM_LOCK_SCHEDULED'
    severity: 'INFO' | 'WARN' | 'ERROR'
    parameters?: { [key: string]: string }
  }[]
}

const maintenanceDateTime = addMinutes(new Date(), 30).toISOString()

export const notificationMock: NotificationType = {
  notifications: [
    {
      code: 'SYSTEM_IMPORT_FINISHED',
      severity: 'WARN',
    },
    {
      code: 'SYSTEM_LOCKED',
      severity: 'INFO',
    },
    {
      code: 'LICENSE_MISSING',
      severity: 'ERROR',
    },
    {
      code: 'LICENSE_EXPIRED_SOFT',
      severity: 'WARN',
    },
    {
      code: 'LICENSE_EXPIRED_HARD',
      severity: 'ERROR',
    },
    {
      code: 'LICENSE_INCOMPATIBLE',
      severity: 'ERROR',
    },
    {
      code: 'SYSTEM_LOCK_SCHEDULED',
      severity: 'WARN',
      parameters: { maintenanceDateTime: maintenanceDateTime },
    },
  ],
}

export const partNotificationMock: NotificationType = {
  notifications: [
    {
      code: 'SYSTEM_IMPORT_FINISHED',
      severity: 'WARN',
    },
    {
      code: 'SYSTEM_LOCKED',
      severity: 'INFO',
    },
    {
      code: 'LICENSE_MISSING',
      severity: 'ERROR',
    },
  ],
}

export const licenseExpiredSoft =
  'Your CLIQ Web Manager license has expired. Please contact your CLIQ provider to renew your license to continue using the application.'
export const licenseExpiredHard =
  'Your CLIQ Web Manager license has expired. Your system will soon be locked. Please contact your CLIQ provider to renew your license.'
export const systemLockScheduled = `The system will go down for maintenance in ${formatDistanceToNow(maintenanceDateTime)}. Please finish your work and log out.`
export const systemImportFinished = 'A new extension has been imported and can be activated in extensions settings.'
export const systemLocked = 'The system is locked and might currently be updated with a new factory extension.'
export const systemReadyToUnlock = 'Your system is ready to be unlocked. Please resolve any license issues to proceed.'
export const licenseMissing = 'Please contact your CLIQ provider to get a license to start using CLIQ Web Manager.'
