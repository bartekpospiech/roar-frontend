import { FastIcon, KeyIcon, PackageIcon } from '@roar/icons'
import i18n from '@roar/locales/src/i18n'

import { formatDistanceToNow } from 'date-fns'

export type KeyType = 'NORMAL' | 'QUARTZ' | 'DYNAMIC' | 'MASTER_CKEY' | 'SUBMASTER_CKEY' | 'CKEY'

export type IconVariant =
  | 'CKeyBl'
  | 'CKey'
  | 'CKeyMasterBl'
  | 'CKeyMaster'
  | 'KeyDynamicBl'
  | 'KeyDynamic'
  | 'KeyQuartzBl'
  | 'KeyQuartz'
  | 'KeyNormalBl'
  | 'KeyNormal'

export function getIconKey(type: KeyType | undefined, bluetoothSupported: boolean | undefined): IconVariant | null {
  if (!type) return null

  switch (type) {
    case 'MASTER_CKEY':
      return bluetoothSupported ? 'CKeyMasterBl' : 'CKeyMaster'
    case 'CKEY':
      return bluetoothSupported ? 'CKeyBl' : 'CKey'
    case 'SUBMASTER_CKEY':
      return bluetoothSupported ? 'CKeyBl' : 'CKey'
    case 'NORMAL':
      return bluetoothSupported ? 'KeyNormalBl' : 'KeyNormal'
    case 'QUARTZ':
      return bluetoothSupported ? 'KeyQuartzBl' : 'KeyQuartz'
    case 'DYNAMIC':
      return bluetoothSupported ? 'KeyDynamicBl' : 'KeyDynamic'
    default:
      return bluetoothSupported ? 'KeyNormalBl' : 'KeyNormal'
  }
}

export const getNotificationDetails = (
  code: string,
  parameters?: {
    [key: string]: string | number | undefined
  }
) => {
  if (!code) return null
  switch (code) {
    case 'SYSTEM_IMPORT_FINISHED':
      return {
        title: i18n.t('dashboard_notifications.system_import_finished.title'),
        description: i18n.t('dashboard_notifications.system_import_finished.description'),
        icon: PackageIcon,
      }
    case 'SYSTEM_READY_TO_UNLOCK':
      return {
        title: i18n.t('dashboard_notifications.system_ready_to_unlock.title'),
        description: i18n.t('dashboard_notifications.system_ready_to_unlock.description'),
        icon: KeyIcon,
      }
    case 'SYSTEM_LOCKED':
      return {
        title: i18n.t('dashboard_notifications.system_locked.title'),
        description: i18n.t('dashboard_notifications.system_locked.description'),
        icon: FastIcon,
      }
    case 'SYSTEM_LOCK_SCHEDULED':
      return {
        title: i18n.t('dashboard_notifications.system_lock_scheduled.title'),
        description: i18n.t('dashboard_notifications.system_lock_scheduled.description', {
          maintenanceDateTime: parameters
            ? formatDistanceToNow(parameters?.maintenanceDateTime!, { addSuffix: false })
            : new Date(),
        }),
        icon: KeyIcon,
      }
    case 'LICENSE_EXPIRED_SOFT':
      return {
        title: i18n.t('dashboard_notifications.license_expired_soft.title'),
        description: i18n.t('dashboard_notifications.license_expired_soft.description'),
        icon: KeyIcon,
      }
    case 'LICENSE_EXPIRED_HARD':
      return {
        title: i18n.t('dashboard_notifications.license_expired_hard.title'),
        description: i18n.t('dashboard_notifications.license_expired_hard.description'),
        icon: KeyIcon,
      }
    case 'LICENSE_MISSING':
      return {
        title: i18n.t('dashboard_notifications.license_missing.title'),
        description: i18n.t('dashboard_notifications.license_missing.description'),
        icon: KeyIcon,
      }
    case 'LICENSE_INCOMPATIBLE':
      return {
        title: i18n.t('dashboard_notifications.license_incompatible.title'),
        description: i18n.t('dashboard_notifications.license_incompatible.description'),
        icon: KeyIcon,
      }
  }
}

export const variantMap: Record<string, 'subtle' | 'gray' | 'warning' | 'danger'> = {
  LOST: 'warning',
  BROKEN: 'danger',
  HANDED_OUT: 'subtle',
  IN_STOCK: 'gray',
}

export const formatLabel = (label: string) =>
  label
    .toLowerCase()
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

export const createBreadcrumbPaths = (location: string) => location?.split('/').filter(Boolean)

const keyFormatter = (key?: string) => {
  if (key === 'zipcode') {
    return 'zipCode'
  }
  if (key === 'keyholder') {
    return 'assignedToIdentifier'
  }
  return key
}

export const transformArrayToObject = (arr: string[]): Record<string, string> =>
  arr
    .map(item => {
      const [key, value] = item.split(':')
      console.log(keyFormatter(key), key)
      return { [String(keyFormatter(key))]: value || '' }
    })
    .reduce((acc, curr) => ({ ...acc, ...curr }), {})

export const selectedAttributeLabel = (attribute: string) => {
  if (attribute === 'keyholder') {
    return 'Key Holder'
  }
  if (attribute === 'zipcode') {
    return 'Zip Code'
  }
  return attribute
}

export function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date
    .toLocaleString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    })
    .replace(/\//g, '-')
}
