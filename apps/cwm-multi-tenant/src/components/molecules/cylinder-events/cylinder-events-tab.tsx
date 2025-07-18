import { useTranslation } from '@roar/locales'
import { ColumnDef, Heading, Stack, Table, Text } from '@roar/ui'
import { useMemo } from 'react'

import { NotFound } from '@/components'

import { eventsDummy } from './cylinder-events-dummy'

export const CylinderEventsTab = () => {
  const { t } = useTranslation('cylinders')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cylinderEventsColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        header: t('date'),
        accessorKey: 'date',
        id: 'date',
        cell: ({ getValue }) => (
          <Text lineClamp={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: t('event'),
        accessorKey: 'event',
        id: 'event',
        cell: ({ getValue }) => (
          <Text lineClamp={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
        enableSorting: false,
      },
      {
        header: t('performed_by'),
        accessorKey: 'performedBy',
        cell: ({ getValue }) => (
          <Text lineClamp={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
        enableSorting: false,
      },
    ],
    [t]
  )
  return (
    <Stack gap={6} w="full" my={6} alignItems="stretch">
      <Heading as="h3" fontSize="lg">
        {t('events')}
      </Heading>
      {Array.isArray(eventsDummy) && eventsDummy.length > 0 ? (
        <Table
          data={eventsDummy}
          columns={cylinderEventsColumns}
          defaultSortBy="date"
          page={1}
          count={3}
          pageSize={10}
          limit="10"
          isCustomize={false}
        />
      ) : (
        <NotFound title={t('no_events')} />
      )}
    </Stack>
  )
}
