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
