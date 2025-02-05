import { useTranslation } from '@roar/locales'
import { ColumnDef, Flex, Heading, Stack, Table, Text } from '@roar/ui'
import { Tag } from '@roar/ui-v2'
import { useMemo } from 'react'

import { NotFound, RequestAuditTrail } from '@/components'

import { auditTrailDummy } from './cylinder-audit-trail-dummy'

export const CylinderAuditTrailTab = () => {
  const { t } = useTranslation('cylinders')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const auditTrailColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        header: t('date'),
        accessorKey: 'date',
        id: 'date',
        cell: ({ getValue }) => (
          <Text noOfLines={1} maxW={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
        enableSorting: false,
      },
      {
        header: t('event_by_name'),
        accessorKey: 'name',
        id: 'Name',
        cell: ({ getValue }) => (
          <Text noOfLines={1} maxW={48} fontSize="sm">
            {getValue()}
          </Text>
        ),
        enableSorting: false,
      },
      {
        header: t('event_by_marking'),
        accessorKey: 'marking',
        id: 'Marking',
        cell: ({ getValue }) => (
          <Text noOfLines={1} maxW={48} fontSize="sm" fontWeight="bold">
            {getValue()}
          </Text>
        ),
        enableSorting: false,
      },
      {
        header: t('assigned_to'),
        accessorKey: 'assignedTo',
        id: 'assignedTo',
        cell: ({ getValue }) => (
          <Text noOfLines={1} maxW={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
        enableSorting: false,
      },
      {
        header: t('command'),
        accessorKey: 'command',
        cell: ({ getValue }) => (
          <Text noOfLines={1} maxW={48} fontSize="sm">
            {getValue()}
          </Text>
        ),
        enableSorting: false,
      },
      {
        header: t('result'),
        accessorKey: 'result',
        id: 'result',
        cell: ({ getValue }) => {
          const value = getValue()
          const variantMap: Record<string, 'success' | 'danger'> = {
            DENIED: 'danger',
            SUCCESS: 'success',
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
    ],
    [t]
  )
  return (
    <Stack spacing={6} w="full" my={6} alignItems="stretch">
      <Flex justifyContent="space-between" alignItems="center" mb={3}>
        <Heading as="h3" fontSize="lg">
          {t('audit_trail')}
        </Heading>
        <RequestAuditTrail />
      </Flex>
      {Array.isArray(auditTrailDummy) && auditTrailDummy.length > 0 ? (
        <Table
          data={auditTrailDummy}
          columns={auditTrailColumns}
          page={1}
          count={3}
          pageSize={10}
          limit="10"
          isCustomize={false}
        />
      ) : (
        <NotFound title={t('no_audit_trail')} />
      )}
    </Stack>
  )
}
