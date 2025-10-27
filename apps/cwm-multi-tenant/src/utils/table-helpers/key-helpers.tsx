import { CheckIcon, RefreshCircleIcon, XMarkIcon } from '@roar/icons'
import i18n from '@roar/locales/src/i18n'
import { KeyIcon, KeyIconType, Tag, Text } from '@roar/ui'
import { formatLabel, variantMap } from '@roar/utils'

type AssignedTo = {
  type?: 'VISITOR' | 'EMPLOYEE'
  firstName?: string
  lastName?: string
  identifier?: string
}

type KeyTypeData = {
  type: KeyIconType
  bluetoothSupported: boolean
}

type KeyTypeRow = {
  type: KeyIconType
  bluetoothSupported: boolean
}

export const keyTypeColumn = {
  header: i18n.t('type', { ns: 'keys' }),
  accessorFn: (row: KeyTypeRow): KeyTypeData => {
    const { type, bluetoothSupported } = row
    return { type, bluetoothSupported }
  },
  id: 'type',
  cell: ({ getValue }: { getValue: () => KeyTypeData }) => {
    const { type, bluetoothSupported } = getValue()
    return <KeyIcon type={type} bluetoothSupported={bluetoothSupported} />
  },
  enableSorting: false,
}

export const keyMarkingColumn = {
  header: i18n.t('marking', { ns: 'keys' }),
  accessorKey: 'marking',
  id: 'marking',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
}

export const keyNameColumn = {
  header: i18n.t('name', { ns: 'keys' }),
  accessorKey: 'name',
  id: 'name',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm" textOverflow="ellipsis" wordBreak="break-all">
      {getValue()}
    </Text>
  ),
}

export const keyStatusColumn = {
  header: i18n.t('status', { ns: 'keys' }),
  accessorKey: 'status',
  id: 'status',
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
        {formatLabel(value)}
      </Tag>
    )
  },
  enableSorting: false,
}

export const keyKeyHolderColumn = {
  header: i18n.t('key_holder', { ns: 'keys' }),
  accessorKey: 'assignedTo' as const,
  id: 'assigned' as const,
  accessorFn: (row: { handedOutTo?: AssignedTo }): string =>
    row.handedOutTo
      ? row.handedOutTo?.type === 'EMPLOYEE'
        ? `${row.handedOutTo?.firstName} ${row.handedOutTo?.lastName}`
        : `${row.handedOutTo?.firstName}`
      : '',
  cell: ({ getValue }: { getValue: () => string }) => (
    <Text lineClamp={1} fontSize="sm">
      {getValue()}
    </Text>
  ),
}

export const keyPendingUpdateColumn = {
  header: () => <RefreshCircleIcon fill="primary.light" color="transparent" h="6" w="6" />,
  accessorFn: (row: { pendingUpdate: string }) => row.pendingUpdate,
  cell: ({ getValue }: { getValue: () => string }) =>
    getValue() ? <CheckIcon color="green.600" /> : <XMarkIcon color="error" />,
  id: 'Pending Update',
  enableSorting: false,
}
