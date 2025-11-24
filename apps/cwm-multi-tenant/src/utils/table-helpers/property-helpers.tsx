import i18n from '@roar/locales/src/i18n'
import { Tag, Text } from '@roar/ui'
import { PropertyColumn, variantMap } from '@roar/utils'

export const propertyIdentifierColumn = (t: typeof i18n.t) => ({
  header: t('identifier'),
  accessorKey: 'identifier',
  id: PropertyColumn.IDENTIFIER,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const propertyNameColumn = (t: typeof i18n.t) => ({
  header: t('name'),
  accessorKey: 'name',
  id: PropertyColumn.NAME,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const propertyLocationColumn = (t: typeof i18n.t) => ({
  header: t('property_details.location'),
  accessorKey: 'location',
  id: PropertyColumn.LOCATION,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const propertyStreetColumn = (t: typeof i18n.t) => ({
  header: t('property_details.street'),
  accessorKey: 'address.street',
  id: PropertyColumn.STREET,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const propertyZipCodeColumn = (t: typeof i18n.t) => ({
  header: t('property_details.zip_code'),
  accessorKey: 'address.zipCode',
  id: PropertyColumn.ZIP_CODE,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const propertyStatusColumn = (t: typeof i18n.t) => ({
  header: t('status'),
  accessorKey: 'status',
  id: PropertyColumn.STATUS,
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
