import { useTranslation } from '@roar/locales'
import { ColumnDef, Heading, Stack, Table, Text } from '@roar/ui'
import { useMemo } from 'react'

import { NotFound } from '@/components'

import { eventsDummy } from './cylinder-events-dummy'

export const CylinderEventsTab = () => {
  const { t } = useTranslation('keys')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const keysColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        header: t('Date'),
        accessorKey: 'date',
        id: 'date',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: t('Event'),
        accessorKey: 'event',
        id: 'event',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
        enableSorting: false,
      },
      {
        header: t('Performed by'),
        accessorKey: 'performedBy',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
        enableSorting: false,
      },
    ],
    []
  )
  return (
    <Stack spacing={6} w="full" my={6} alignItems="stretch">
      <Heading as="h3" size="md">
        Events
      </Heading>
      {Array.isArray(eventsDummy) && eventsDummy.length > 0 ? (
        <Table
          data={eventsDummy}
          columns={keysColumns}
          page={1}
          count={3}
          pageSize={10}
          limit="10"
          isCustomize={false}
        />
      ) : (
        <NotFound title="There are no events" />
      )}
    </Stack>
  )
}
