import { KeyResult } from '@roar/api'
import { CheckIcon, KeyDynamicIcon, KeyNormalIcon, RefreshCircleIcon, XMarkIcon } from '@roar/icons'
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
  Tag,
  Text,
  useDisclosure,
  useTablePagination,
} from '@roar/ui'
import { formatLabel, keySearchOptions, variantMap } from '@roar/utils'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useRecoilValue } from 'recoil'

import { EmptyState, KeyListFilters, SearchForm } from '@/components'
import { basePath } from '@/constants'
import { useKeys } from '@/hooks'
import { searchFormState } from '@/store'

const KeyList = (): JSX.Element => {
  const searchForm = useRecoilValue(searchFormState)
  const { limit, page, handleSetLimit, handleSetPage } = useTablePagination()
  const { t } = useTranslation('keys')
  const { open, onOpen, onClose } = useDisclosure()
  const keysColumns = useMemo<ColumnDef<KeyResult>[]>(
    () => [
      {
        header: t('type'),
        accessorKey: 'type',
        id: 'type',
        cell: ({ getValue }) => (
          <>{getValue() === 'DYNAMIC' ? <KeyDynamicIcon color="brand.800" /> : <KeyNormalIcon color="brand.800" />}</>
        ),
        enableSorting: false,
      },
      {
        header: t('marking'),
        accessorKey: 'marking',
        id: 'marking',
        cell: ({ getValue }) => (
          <Text lineClamp={1} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('name'),
        accessorKey: 'name',
        id: 'name',
        cell: ({ getValue }) => (
          <Text lineClamp={1} fontSize="sm" textOverflow="ellipsis" wordBreak="break-all">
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
            <Tag size="sm" fontWeight="bold" minW={14} variant={variantMap[value] || 'gray'} w="max-content">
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
          <Text lineClamp={1} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: () => <RefreshCircleIcon fill="primary.light" color="transparent" h="6" w="6" />,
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

  const [status, setStatus] = useState<string[]>([])

  const [type, setType] = useState<string[]>([])

  const searchFormOptions = {
    options: keySearchOptions(t).map(option => ({
      ...option,
      isDisabled: searchForm.some(tag => tag.includes(option.value)),
    })),
  }

  return (
    <>
      <Container p={4} fluid>
        <Breadcrumb paths={['keys']} />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('keys_list')}
        </Heading>
        <Box bg="white" p={4} borderRadius={'sm'}>
          <SearchForm options={searchFormOptions.options} onFilterClick={onOpen} isDropdown isIcon isFilter />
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
                onPageChange={e => handleSetPage('page' in e ? e.page : page)}
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} open={open} onClose={onClose} id="key_filters">
        <KeyListFilters status={status} type={type} setStatus={setStatus} setType={setType} />
      </Drawer>
    </>
  )
}

export default KeyList
