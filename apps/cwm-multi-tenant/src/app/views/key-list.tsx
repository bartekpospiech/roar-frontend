import { KeyResult } from '@roar/api'
import { CheckIcon, KeyDynamic, KeyNormal, RefreshCircleIcon, XMarkIcon } from '@roar/icons'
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
import { formatLabel, variantMap } from '@roar/utils'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

import { EmptyState, KeyListFilters, SearchForm } from '@/components'
import { basePath } from '@/constants'
import { useKeys } from '@/hooks'
import { keysState, tagsKeysState } from '@/store'

const KeyList = (): JSX.Element => {
  const { limit, page, handleSetLimit, handleSetPage } = useTablePagination()
  const { t } = useTranslation('keys')
  const { isOpen, onOpen, onClose } = useDisclosure()
  const keysColumns = useMemo<ColumnDef<KeyResult>[]>(
    () => [
      {
        header: t('type'),
        accessorKey: 'type',
        id: 'type',
        cell: ({ getValue }) => (
          <>{getValue() === 'DYNAMIC' ? <KeyDynamic color="brand.800" /> : <KeyNormal color="brand.800" />}</>
        ),
        size: 6,
        enableSorting: false,
      },
      {
        header: t('marking'),
        accessorKey: 'marking',
        id: 'marking',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={32} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('second_marking'),
        accessorKey: 'secondMarking',
        id: 'second_marking',
        isVisible: false,
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={40} fontSize="sm">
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
          return (
            <Tag size="sm" fontWeight="bold" variant={variantMap[value] || 'gray'} w="max-content">
              {formatLabel(value)}
            </Tag>
          )
        },
      },
      {
        header: t('key_holder'),
        accessorKey: 'assignedTo',
        id: 'assigned',
        accessorFn: row =>
          row.assignedTo
            ? row.assignedTo?.employee
              ? `${row.assignedTo?.firstName} ${row.assignedTo?.lastName}`
              : `${row.assignedTo?.identifier}`
            : '',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={48} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: () => <RefreshCircleIcon fill="primary.light" color="transparent" />,
        accessorFn: row => row.pendingUpdate,
        cell: ({ getValue }) => (getValue() ? <CheckIcon color="green.600" /> : <XMarkIcon color="error" />),
        id: 'Pending Update',
        enableSorting: false,
      },
    ],
    [t]
  )

  const [searchParams] = useSearchParams()

  const sortByFilter = searchParams.get('sort-by') || 'MARKING'
  const sortOrderFilter = searchParams.get('sort-order') || 'DESC'
  const typeFilter = searchParams.getAll('type')
  const statusFilter = searchParams.getAll('status')

  const { data, count, isPending } = useKeys({
    limit,
    page,
    sortByFilter,
    sortOrderFilter,
    typeFilter,
    statusFilter,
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
              ]}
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
                image={<Image src={`/${basePath}/assets/no_results.svg`} alt="Empty State" />}
              />
            ) : (
              <Table
                data={data?.keys || []}
                defaultSortBy="marking"
                columns={keysColumns}
                page={page}
                count={count}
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
