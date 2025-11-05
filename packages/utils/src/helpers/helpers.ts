import { FastIcon, KeyIcon, PackageIcon } from '@roar/icons'
import i18n from '@roar/locales/src/i18n'

import { formatDistanceToNow } from 'date-fns'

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
  INSTALLED: 'subtle',
  IN_STOCK: 'gray',
}

export const formatLabel = (label: string) =>
  label
    .toLowerCase()
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')

const keyFormatter = (key: string, value?: string) => {
  if (key === 'zipcode') {
    return {
      zipCode: value || '',
    }
  }
  if (key === 'keyholder') {
    return {
      handedOutTo: {
        firstName: value || '',
      },
    }
  }
  return {
    [key]: value || '',
  }
}

export const transformArrayToObject = (arr: string[]) =>
  arr
    .map(item => {
      const [key, value] = item.split(':')
      if (!key) return {}
      return keyFormatter(key, value)
    })
    .reduce((acc, curr) => ({ ...acc, ...curr }) as object, {})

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

export const capitalizeFirstLetter = (string: string) => {
  return string.charAt(0).toUpperCase() + string.slice(1)
}

export const noPropertyTextStyle = (property?: unknown) =>
  property ? {} : { fontStyle: 'italic', color: 'blackAlpha.600' }
