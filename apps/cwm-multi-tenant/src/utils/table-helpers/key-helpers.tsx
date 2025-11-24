import { KeyHolder } from '@roar/api'
import { CheckIcon, RefreshCircleIcon, XMarkIcon } from '@roar/icons'
import i18n from '@roar/locales/src/i18n'
import { KeyIcon, KeyIconType, Tag, Text } from '@roar/ui'
import { KeyColumn, variantMap } from '@roar/utils'

type KeyTypeData = {
  type: KeyIconType
  bluetoothSupported: boolean
}

type KeyTypeRow = {
  type: KeyIconType
  bluetoothSupported: boolean
}

export const keyTypeColumn = (t: typeof i18n.t) => ({
  header: t('type'),
  accessorFn: (row: KeyTypeRow): KeyTypeData => {
    const { type, bluetoothSupported } = row
    return { type, bluetoothSupported }
  },
  id: KeyColumn.TYPE,
  cell: ({ getValue }: { getValue: () => KeyTypeData }) => {
    const { type, bluetoothSupported } = getValue()
    return <KeyIcon type={type} bluetoothSupported={bluetoothSupported} />
  },
  enableSorting: false,
})

export const keyMarkingColumn = (t: typeof i18n.t) => ({
  header: t('marking'),
  accessorKey: 'marking',
  id: KeyColumn.MARKING,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const keyNameColumn = (t: typeof i18n.t) => ({
  header: t('name'),
  accessorKey: 'name',
  id: KeyColumn.NAME,
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" textOverflow="ellipsis" wordBreak="break-all">
      {getValue()}
    </Text>
  ),
})

export const keyStatusColumn = (t: typeof i18n.t) => ({
  header: t('status'),
  accessorKey: 'status',
  id: KeyColumn.STATUS,
  cell: ({ getValue }: { getValue: () => string }) => {
    const value = getValue()
    return (
      <Tag
        size="sm"
        fontWeight="bold"
        textAlign="center"
        minW={14}
        variant={variantMap[value] || 'gray'}
        w="max-content"
      >
        {t(value)}
      </Tag>
    )
  },
  enableSorting: false,
})

export const keyKeyHolderColumn = (t: typeof i18n.t) => ({
  header: t('assigned_to'),
  accessorKey: 'assignedTo' as const,
  id: KeyColumn.HANDED_OUT,
  accessorFn: (row: { handedOutTo?: KeyHolder }): string =>
    row.handedOutTo
      ? row.handedOutTo.type === 'EMPLOYEE'
        ? `${row.handedOutTo.firstName} ${row.handedOutTo.lastName}`
        : `${row.handedOutTo.firstName}`
      : '',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
})

export const keyPendingUpdateColumn = () => ({
  header: () => <RefreshCircleIcon fill="primary.light" color="transparent" h="6" w="6" />,
  accessorFn: (row: { pendingUpdate: string }) => row.pendingUpdate,
  cell: ({ getValue }: { getValue: () => string }) =>
    getValue() ? <CheckIcon color="green.600" /> : <XMarkIcon color="error" />,
  id: KeyColumn.PENDING_UPDATE,
  enableSorting: false,
})
