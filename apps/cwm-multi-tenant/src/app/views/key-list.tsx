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
  Image,
  Table,
  Text,
  useControllableState,
  useDisclosure,
  useTablePagination,
} from '@roar/ui'
import { Tag } from '@roar/ui-v2'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

import { EmptyState, KeyListFilters, SearchForm, useSearchForm } from '@/components'
import { useKeys } from '@/hooks'
import { keysState, tagsKeysState } from '@/store'

const KeyList = (): JSX.Element => {
  const { limit, page, handleSetLimit, handleSetPage } = useTablePagination()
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
          <>{getValue() === 'DYNAMIC' ? <KeyDynamic color="brand.800" /> : <KeyNormal color="brand.800" />}</>
        ),
        size: 12,
        enableSorting: false,
      },
      {
        header: t('marking'),
        accessorKey: 'marking',
        id: 'Marking',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={24} fontWeight="bold" fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('second_marking'),
        accessorKey: 'secondMarking',
        id: 'second_marking',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={40} fontWeight="bold" fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('name'),
        accessorKey: 'name',
        id: 'name',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={48} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('status'),
        accessorKey: 'status',
        id: 'status',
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
        accessorKey: 'assignedTo',
        id: 'assigned',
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

  const [searchParams] = useSearchParams()
  const searchForm = useSearchForm({ searchFormState: keysState, tagsState: tagsKeysState })

  const sortByFilter = searchParams.get('sort-by') || 'MARKING'
  const sortOrderFilter = searchParams.get('sort-order') || 'DESC'
  const typeFilter = searchParams.getAll('type')
  const statusFilter = searchParams.getAll('status')

  const searchValue = searchForm.tags ? searchForm.tags[0] : ''
  const { data, isPending } = useKeys({
    limit,
    page,
    sortByFilter,
    sortOrderFilter,
    typeFilter,
    statusFilter,
    searchValue,
  })

  const [status, setStatus] = useControllableState<string[]>({
    defaultValue: [],
  })

  const [type, setType] = useControllableState<string[]>({
    defaultValue: [],
  })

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
          <Box mt={4}>
            {data?.keys.length === 0 ? (
              <EmptyState
                title={t('empty_state.title')}
                description={t('empty_state.description')}
                image={<Image src="/landlord/assets/no_results.svg" alt="Empty State" />}
              />
            ) : (
              <Table
                data={data?.keys || []}
                columns={keysColumns}
                page={page}
                count={Number(count) || 56}
                pageSize={limit}
                limit={limit.toString()}
                customizeHeader={t('customize_table')}
                customizeString={t('customize')}
                isLoading={isPending}
                isNavigate={true}
                setLimit={handleSetLimit}
                onChange={e => handleSetPage('page' in e ? e.page : page)}
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} isOpen={isOpen} onClose={onClose} id="key_filters">
        <KeyListFilters status={status} type={type} setStatus={setStatus} setType={setType} />
      </Drawer>
    </>
  )
}

export default KeyList
