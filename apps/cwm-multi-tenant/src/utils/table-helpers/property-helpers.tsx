import i18n from '@roar/locales/src/i18n'
import { Tag, Text } from '@roar/ui'
import { formatLabel, PropertyColumn, variantMap } from '@roar/utils'

export const propertyIdentifierColumn = {
  header: i18n.t('identifier', { ns: 'properties' }),
  accessorKey: 'identifier',
  id: PropertyColumn.IDENTIFIER,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
}

export const propertyNameColumn = {
  header: i18n.t('name', { ns: 'properties' }),
  accessorKey: 'name',
  id: 'name',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
}

export const propertyLocationColumn = {
  header: i18n.t('property_details.location', { ns: 'properties' }),
  accessorKey: 'location',
  id: PropertyColumn.LOCATION,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
}

export const propertyStreetColumn = {
  header: i18n.t('property_details.street', { ns: 'properties' }),
  accessorKey: 'address.street',
  id: PropertyColumn.STREET,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
}

export const propertyZipCodeColumn = {
  header: i18n.t('property_details.zip_code', { ns: 'properties' }),
  accessorKey: 'address.zipCode',
  id: PropertyColumn.ZIP_CODE,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
}

export const propertyStatusColumn = {
  header: i18n.t('status', { ns: 'properties' }),
  accessorKey: 'status',
  id: PropertyColumn.STATUS,
  cell: ({ getValue }: { getValue: () => string }) => {
    const value = getValue() as string
    return (
      <Tag size="sm" fontWeight="bold" variant={variantMap[value] || 'gray'} w="max-content">
        {formatLabel(value)}
      </Tag>
    )
  },
  enableSorting: false,
}
