import { useTranslation } from '@roar/locales'
import { ColumnDef, Table, Text } from '@roar/ui'
import { useMemo } from 'react'

import { NotFound } from '@/components'

import { cylindersProperty } from './property-cylinders-dummy'

export const PropertyCylindersTab = () => {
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
    ],
    []
  )
  return (
    <>
      {Array.isArray(cylindersProperty) && cylindersProperty.length > 0 ? (
        <Table
          data={cylindersProperty}
          columns={keysColumns}
          defaultSortBy="name"
          page={1}
          count={3}
          pageSize={10}
          limit="10"
          isCustomize={false}
        />
      ) : (
        <NotFound title={t('property_details.no_cylinders')} />
      )}
    </>
  )
}
