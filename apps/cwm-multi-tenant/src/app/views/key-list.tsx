import { KeyResult } from '@roar/api'
import { CogWheelIcon, KeyDynamic, KeyNormal, RefreshCircleIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import {
  Box,
  Breadcrumb,
  ColumnDef,
  Container,
  Drawer,
  Heading,
  Table,
  Text,
  useControllableState,
  useDisclosure,
} from '@roar/ui'
import { IconButton, Tag } from '@roar/ui-v2'
import { useMemo } from 'react'

import { KeyListFilters, SearchForm, useSearchForm } from '@/components'
import { useKeys } from '@/hooks'
import { keysState, tagsKeysState } from '@/store'

const KeyList = (): JSX.Element => {
  const { t } = useTranslation('keys')
  const count = JSON.parse(sessionStorage.getItem('count') || '0')
  const { isOpen, onOpen, onClose } = useDisclosure()
  const keysColumns = useMemo<ColumnDef<KeyResult>[]>(
    () => [
      {
        header: t('type'),
        accessorKey: 'type',
        id: 'Type',
        cell: ({ getValue }) => (
          <IconButton
            aria-label={getValue() as string}
            bg="{colors.brand.100}"
            size="sm"
            variant="plain"
            rounded="full"
            position="static"
            icon={getValue() === 'DYNAMIC' ? <KeyDynamic color="brand.800" /> : <KeyNormal color="brand.800" />}
          />
        ),
        enableSorting: false,
      },
      {
        header: t('marking'),
        accessorKey: 'marking',
        id: 'Marking',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={48} fontWeight="bold" fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('name'),
        accessorKey: 'name',
        id: 'Name',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('status'),
        accessorKey: 'status',
        id: 'Status',
        cell: ({ getValue }) => {
          const value = getValue() as string
          const variantMap: Record<string, 'subtle' | 'gray' | 'warning' | 'danger'> = {
            LOST: 'warning',
            BROKEN: 'danger',
            HANDED_OUT: 'subtle',
            IN_STOCK: 'gray',
          }
          const variant = variantMap[value] || 'gray'
          const formatLabel = (label: string) => {
            const lowerCasedLabel = label.toLowerCase()
            const words = lowerCasedLabel.split('_')
            words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1)
            return words.join(' ')
          }
          return (
            <Tag size="sm" fontWeight="bold" variant={variant}>
              {formatLabel(value)}
            </Tag>
          )
        },
      },
      {
        header: t('key_holder'),
        accessorFn: row => (row.assignedTo ? `${row.assignedTo?.firstName} ${row.assignedTo?.lastName}` : ''),
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: () => <RefreshCircleIcon fill="primary.light" color="transparent" />,
        accessorFn: row => row.pendingUpdate,
        cell: ({ getValue }) =>
          getValue() ? (
            <CogWheelIcon fill="primary.light" color="primary.light" />
          ) : (
            <CogWheelIcon color="primary.light" />
          ),
        id: 'Pending Update',
        enableSorting: false,
      },
    ],
    [t]
  )

  const [page, setPage] = useControllableState<number>({
    defaultValue: 1,
  })
  const [limit, setLimit] = useControllableState<number>({
    defaultValue: 10,
  })
  const [status, setStatus] = useControllableState<string[]>({
    defaultValue: [],
  })
  const [type, setType] = useControllableState<string[]>({
    defaultValue: [],
  })
  const handleSetLimit = (limit: string | number) => {
    if (typeof limit === 'string') {
      setLimit(Number(limit))
    } else {
      setLimit(limit)
    }
  }
  const searchForm = useSearchForm({ searchFormState: keysState, tagsState: tagsKeysState })

  const searchValue = searchForm.tags ? searchForm.tags[0] : ''
  const { data, isPending } = useKeys({ limit, page, status, type, searchValue })

  return (
    <>
      <Container p={4} spacing={0}>
        <Breadcrumb paths={['keys']} />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('keys_list')}
        </Heading>
        <Box bg="white" p={4} borderRadius={'sm'}>
          <Box w="75%">
            <SearchForm
              searchFormState={keysState}
              tagsState={tagsKeysState}
              options={[
                { label: t('searchForm.name'), id: 'name', value: 'name' },
                { label: t('searchForm.marking'), id: 'marking', value: 'marking' },
                { label: t('searchForm.status'), id: 'status', value: 'status' },
                { label: t('searchForm.firstName'), id: 'firstName', value: 'firstName' },
                { label: t('searchForm.lastName'), id: 'lastName', value: 'lastName' },
              ]}
              optionsFilter={[{ label: 'Type', id: 'type', value: 'type' }]}
              onFilterClick={onOpen}
              isDropdown
              isIcon
              isFilter
            />
          </Box>
          <Table
            data={data?.keys || []}
            columns={keysColumns}
            page={page}
            count={Number(count)}
            pageSize={limit}
            limit={limit.toString()}
            customizeHeader={t('customize_table')}
            customizeString={t('customize')}
            isLoading={isPending}
            isNavigate={true}
            setLimit={handleSetLimit}
            onChange={e => setPage('page' in e ? e.page : page)}
          />
        </Box>
      </Container>
      <Drawer header={t('filter')} isOpen={isOpen} onClose={onClose} id="key_filters">
        <KeyListFilters status={status} type={type} setStatus={setStatus} setType={setType} />
      </Drawer>
    </>
  )
}

export default KeyList
