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
