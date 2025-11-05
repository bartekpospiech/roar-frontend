import { KeyResult } from '@roar/api'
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
  useDisclosure,
  useTablePagination,
} from '@roar/ui'
import { keySearchOptions } from '@roar/utils'
import { createFileRoute, useSearch } from '@tanstack/react-router'
import { useAtomValue } from 'jotai'
import { useMemo, useState } from 'react'

import { EmptyState, KeyListFilters, SearchForm } from '@/components'
import { basePath } from '@/constants'
import { useKeys } from '@/hooks'
import { searchFormState } from '@/store'
import {
  keyKeyHolderColumn,
  keyMarkingColumn,
  keyNameColumn,
  keyPendingUpdateColumn,
  keyStatusColumn,
  keyTypeColumn,
} from '@/utils'

const KeyList = () => {
  const searchForm = useAtomValue(searchFormState)
  const { limit, page, handleSetLimit, handleSetPage } = useTablePagination()
  const { t } = useTranslation('keys')
  const { open, onOpen, onClose } = useDisclosure()
  const keysColumns = useMemo<ColumnDef<KeyResult>[]>(
    () =>
      [
        keyTypeColumn,
        keyMarkingColumn,
        keyNameColumn,
        keyStatusColumn,
        keyKeyHolderColumn,
        keyPendingUpdateColumn,
      ] as ColumnDef<KeyResult>[],
    [t]
  )

  const searchParams = useSearch({ from: '/keys' })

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

  const [status, setStatus] = useState<string[]>(statusFilter)

  const [type, setType] = useState<string[]>(typeFilter)

  const searchFormOptions = {
    options: keySearchOptions(t).map(option => ({
      ...option,
      isDisabled: searchForm.some(tag => tag.includes(option.value)),
    })),
  }

  return (
    <>
      <Container p={4} fluid>
        <Breadcrumb paths={[{ label: 'key list', link: 'keys' }]} />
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
                path="/keys/"
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} open={open} onClose={onClose} id="key_filters">
        <KeyListFilters
          status={status}
          type={type}
          setStatus={setStatus}
          setType={setType}
          onFilterChange={() => handleSetPage(1)}
        />
      </Drawer>
    </>
  )
}

export const Route = createFileRoute('/keys')({
  component: KeyList,
})
