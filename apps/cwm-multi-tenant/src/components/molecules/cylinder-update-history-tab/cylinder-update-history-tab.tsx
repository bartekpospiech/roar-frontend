import { useTranslation } from '@roar/locales'
import { ColumnDef, Heading, Stack, Table, Tag, Text } from '@roar/ui'
import { useMemo } from 'react'

import { NotFound } from '@/components'

import { historyDummy } from './cylinder-update-history-dummy'

export const CylinderUpdateHistoryTab = () => {
  const { t } = useTranslation('keys')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const keysColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        header: t('Created'),
        accessorKey: 'created',
        id: 'created',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: t('type'),
        accessorKey: 'type',
        id: 'type',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
        enableSorting: false,
      },
      {
        header: 'Status',
        accessorKey: 'status',
        id: 'status',
        cell: ({ getValue }) => {
          const value = getValue() as string
          const variantMap: Record<string, 'subtle' | 'success' | 'danger'> = {
            CANCELLED: 'danger',
            NEW: 'subtle',
            FINISHED: 'success',
          }
          const variant = variantMap[value] || 'gray'
          const formatLabel = (label: string) => {
            const lowerCasedLabel = label.toLowerCase()
            const words = lowerCasedLabel.split('_')
            words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1)
            return words.join(' ')
          }
          return <Tag label={formatLabel(value)} size="sm" fontWeight="bold" variant={variant} />
        },
        enableSorting: false,
      },
      {
        header: t('Requested by'),
        accessorKey: 'requestedBy',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
        enableSorting: false,
      },
      {
        header: t('Finished'),
        accessorKey: 'finishedTime',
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
        Update history
      </Heading>
      {Array.isArray(historyDummy) && historyDummy.length > 0 ? (
        <Table
          data={historyDummy}
          columns={keysColumns}
          page={1}
          count={3}
          pageSize={10}
          limit="10"
          isCustomize={false}
        />
      ) : (
        <NotFound title="property_details.no_keys" />
      )}
    </Stack>
  )
}
