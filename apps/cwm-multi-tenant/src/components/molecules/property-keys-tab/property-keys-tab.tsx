import { useTranslation } from '@roar/locales'
import { ColumnDef, Table, Text } from '@roar/ui'
import { useMemo } from 'react'

import { NotFound } from '@/components'

import { keysProperty } from './property-keys-dummy'

export const PropertyKeysTab = () => {
  const { t } = useTranslation('properties')

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const keysColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        header: 'Marking',
        accessorKey: 'marking',
        id: 'Marking',
        cell: ({ getValue }) => (
          <Text lineClamp={1} w={48} fontSize="sm" fontWeight="bold">
            {getValue()}
          </Text>
        ),
      },
      {
        header: 'Name',
        accessorKey: 'name',
        id: 'Name',
        cell: ({ getValue }) => (
          <Text lineClamp={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: 'Second marking',
        accessorKey: 'secondMarking',
        id: 'SecondMarking',
        cell: ({ getValue }) => (
          <Text lineClamp={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
    ],
    []
  )
  return (
    <>
      {Array.isArray(keysProperty) && keysProperty.length > 0 ? (
        <Table
          data={keysProperty}
          columns={keysColumns}
          defaultSortBy="marking"
          page={1}
          count={3}
          pageSize={10}
          limit="10"
          isCustomize={false}
        />
      ) : (
        <NotFound title={t('property_details.no_keys')} />
      )}
    </>
  )
}
