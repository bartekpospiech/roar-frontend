import { CylinderResult } from '@roar/api'
import { CogWheelIcon } from '@roar/icons'
import i18n from '@roar/locales/src/i18n'
import { Box, CylinderIcon, Tag, Text, Tooltip } from '@roar/ui'
import { variantMap } from '@roar/utils'

import { JobStatusIconMap } from './mappers'

type CylinderTypeData = {
  doubleCylinder: boolean
  typeSideA: string
  typeSideB: string
}

type CylinderTypeRow = {
  doubleCylinder: boolean
  typeSideA: string
  typeSideB: string
}

export const cylinderTypeColumn = ({ t }: { t: (key: string, options?: { ns?: string }) => string }) => ({
  header: t('type', { ns: 'cylinders' }),
  accessorFn: (row: CylinderTypeRow): CylinderTypeData => {
    const { doubleCylinder, typeSideA, typeSideB } = row
    return { doubleCylinder, typeSideA, typeSideB }
  },
  id: 'type',
  cell: ({ getValue }: { getValue: () => CylinderTypeData }) => {
    const { doubleCylinder, typeSideA, typeSideB } = getValue() as CylinderResult
    return (
      <Box
        aria-label={
          doubleCylinder
            ? i18n.t('double_cylinder', { ns: 'cylinders' })
            : i18n.t('single_cylinder', { ns: 'cylinders' })
        }
        p={1}
        display="flex"
        alignItems="center"
        justifyContent="start"
      >
        <CylinderIcon doubleCylinder={doubleCylinder} sideA={typeSideA} sideB={typeSideB} w={8} h={8} />
      </Box>
    )
  },
  enableSorting: false,
})

export const cylinderMarkingColumn = ({ t }: { t: (key: string, options?: { ns?: string }) => string }) => ({
  header: t('marking', { ns: 'cylinders' }),
  accessorKey: 'marking',
  id: 'marking',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const cylinderNameColumn = ({ t }: { t: (key: string, options?: { ns?: string }) => string }) => ({
  header: t('name', { ns: 'cylinders' }),
  accessorKey: 'name',
  id: 'name',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const cylinderLocationColumn = ({ t }: { t: (key: string, options?: { ns?: string }) => string }) => ({
  header: t('location', { ns: 'cylinders' }),
  accessorKey: 'location',
  id: 'location',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const cylinderGroupColumn = ({ t }: { t: (key: string, options?: { ns?: string }) => string }) => ({
  header: t('group', { ns: 'cylinders' }),
  accessorKey: 'group',
  id: 'group',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const cylinderStatusColumn = ({ t }: { t: (key: string, options?: { ns?: string }) => string }) => ({
  header: t('status', { ns: 'cylinders' }),
  accessorKey: 'status',
  id: 'status',
  cell: ({ getValue }: { getValue: () => string }) => {
    const value = getValue()
    return (
      <Tag size="sm" fontWeight="bold" textAlign="center" minW={14} variant={variantMap[value] || 'gray'}>
        {t(value)}
      </Tag>
    )
  },
  enableSorting: false,
})

export const cylinderPendingUpdateColumn = ({ t }: { t: (key: string, options?: { ns?: string }) => string }) => ({
  header: () => (
    <CogWheelIcon
      fill="primary.light"
      color="transparent"
      bg="brand.100"
      border="1px solid"
      borderColor="primary.light"
      borderRadius="full"
      p={0.5}
    />
  ),
  accessorFn: (row: { pendingUpdate: string }) => row.pendingUpdate,
  cell: ({ getValue }: { getValue: () => string }) => {
    const value = getValue()
    const iconStatus = JobStatusIconMap[value] || null
    if (!iconStatus) {
      return null
    }
    return (
      <Tooltip
        showArrow
        content={(t(`job-status.${value}`), { ns: 'cylinders' })}
        positioning={{ offset: { mainAxis: 0, crossAxis: 6 } }}
        placement="bottom-start"
        fontSize="sm"
      >
        <Box>{iconStatus}</Box>
      </Tooltip>
    )
  },
  id: 'pending_update',
  enableSorting: false,
})
