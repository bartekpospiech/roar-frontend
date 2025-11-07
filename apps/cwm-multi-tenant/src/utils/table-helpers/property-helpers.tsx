import i18n from '@roar/locales/src/i18n'
import { Tag, Text } from '@roar/ui'
import { variantMap } from '@roar/utils'

export const propertyIdentifierColumn = (t: typeof i18n.t) => ({
  header: t('identifier'),
  accessorKey: 'identifier',
  id: 'identifier',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const propertyNameColumn = (t: typeof i18n.t) => ({
  header: t('name'),
  accessorKey: 'name',
  id: 'name',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const propertyLocationColumn = (t: typeof i18n.t) => ({
  header: t('property_details.location'),
  accessorKey: 'location',
  id: 'location',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const propertyStreetColumn = (t: typeof i18n.t) => ({
  header: t('property_details.street'),
  accessorKey: 'address.street',
  id: 'street',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const propertyZipCodeColumn = (t: typeof i18n.t) => ({
  header: t('property_details.zip_code'),
  accessorKey: 'address.zipCode',
  id: 'zip_code',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const propertyStatusColumn = (t: typeof i18n.t) => ({
  header: t('status'),
  accessorKey: 'status',
  id: 'status',
  cell: ({ getValue }: { getValue: () => string }) => {
    const value = getValue() as string
    return (
      <Tag size="sm" fontWeight="bold" variant={variantMap[value] || 'gray'} w="max-content">
        {t(value)}
      </Tag>
    )
  },
  enableSorting: false,
})
