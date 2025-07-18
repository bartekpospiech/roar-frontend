import { useTranslation } from '@roar/locales'
import { ColumnDef, Heading, Stack, Table, Tag, Text } from '@roar/ui'
import { useMemo } from 'react'

import { NotFound } from '@/components'

import { historyDummy } from './cylinder-update-history-dummy'

export const CylinderUpdateHistoryTab = () => {
  const { t } = useTranslation('cylinders')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cylinderHistoryColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        header: t('created'),
        accessorKey: 'created',
        id: 'created',
        cell: ({ getValue }) => (
          <Text lineClamp={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: t('type'),
        accessorKey: 'type',
        id: 'type',
        cell: ({ getValue }) => (
          <Text lineClamp={1} maxW={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
        enableSorting: false,
      },
      {
        header: t('status'),
        accessorKey: 'status',
        id: 'status',
        cell: ({ getValue }) => {
          const value = getValue()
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
            return `• ${words.join(' ')}`
          }
          return (
            <Tag size="sm" fontWeight="bold" variant={variant}>
              {formatLabel(value)}
            </Tag>
          )
        },
        enableSorting: false,
      },
      {
        header: t('requested_by'),
        accessorKey: 'requestedBy',
        cell: ({ getValue }) => (
          <Text lineClamp={1} maxW={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
        enableSorting: false,
      },
      {
        header: t('finished'),
        accessorKey: 'finishedTime',
        cell: ({ getValue }) => (
          <Text lineClamp={1} maxW={60} fontSize="sm">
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
        {t('update_history')}
      </Heading>
      {Array.isArray(historyDummy) && historyDummy.length > 0 ? (
        <Table
          data={historyDummy}
          columns={cylinderHistoryColumns}
          defaultSortBy="created"
          page={1}
          count={3}
          pageSize={10}
          limit="10"
          isCustomize={false}
        />
      ) : (
        <NotFound title={t('no_update_history')} />
      )}
    </Stack>
  )
}
