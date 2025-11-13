import { keyListQuery, KeyResult, PermissionLevel } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Box, Breadcrumb, ColumnDef, Container, Drawer, Heading, Image, Table, useDisclosure } from '@roar/ui'
import { keyFilterOptions, keySearchOptions } from '@roar/utils'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { useMemo } from 'react'

import { EmptyState, SearchForm, TableFilters } from '@/components'
import { basePath } from '@/constants'
import { useTableState } from '@/hooks'
import {
  keyKeyHolderColumn,
  keyMarkingColumn,
  keyNameColumn,
  keyPendingUpdateColumn,
  keyStatusColumn,
  keyTypeColumn,
  validateSearchWithDeafults,
} from '@/utils'

const KeyList = () => {
  const { t, i18n } = useTranslation()
  const { open, onOpen, onClose } = useDisclosure()
  const keysColumns = useMemo<ColumnDef<KeyResult>[]>(
    () =>
      [
        keyTypeColumn(t),
        keyMarkingColumn(t),
        keyNameColumn(t),
        keyStatusColumn(t),
        keyKeyHolderColumn(t),
        keyPendingUpdateColumn(),
      ] as ColumnDef<KeyResult>[],
    [i18n.language]
  )

  const navigate = useNavigate({ from: '/keys' })
  const { search, filter, params, setParams, setSearch, setFilter } = useTableState('/_app/keys/')
  const { data, isPending } = useQuery(keyListQuery({ search, filter, params }))
  const count = data?.headers['x-total-count'] ?? 0

  const sortingState = params.sortOrder === 'NONE' ? [] : [{ id: params.sortBy, desc: params.sortOrder === 'DESC' }]

  const searchFormOptions = keySearchOptions(t)
  const filterOptions = keyFilterOptions(t)

  return (
    <>
      <Container p={4} fluid>
        <Breadcrumb
          paths={[
            {
              label: t('dashboard', { ns: 'translation' }),
              to: '/dashboard',
            },
            {
              label: t('key_list', { ns: 'translation' }),
            },
          ]}
        />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('keys_list')}
        </Heading>
        <Box bg="white" p={4} borderRadius={'sm'}>
          <SearchForm
            options={searchFormOptions}
            onFilterClick={onOpen}
            onSearchChange={setSearch}
            activeSearch={search}
          />
          <Box mt={4}>
            {data?.keys.length === 0 ? (
              <EmptyState
                title={t('empty_state_keys.title')}
                description={t('empty_state_keys.description')}
                image={<Image src={`/${basePath}/assets/no_results.svg`} alt="Empty State" />}
              />
            ) : (
              <Table
                sorting={sortingState}
                onSortingChange={sorting => {
                  if (sorting.length !== 0) {
                    const [{ id, desc }] = sorting
                    setParams({ ...params, sortOrder: desc ? 'DESC' : 'ASC', sortBy: id })
                  } else {
                    setParams({ ...params, sortOrder: 'NONE', sortBy: 'MARKING' })
                  }
                }}
                data={data?.keys || []}
                defaultSortBy="MARKING"
                columns={keysColumns}
                page={params.page}
                count={count}
                pageSize={params.pageSize}
                limit={params.pageSize.toString()}
                customizeHeader={t('customize_table')}
                customizeString={t('customize')}
                isLoading={isPending}
                isNavigate={true}
                setLimit={limit => setParams({ ...params, pageSize: limit })}
                onPageChange={e => setParams({ ...params, page: 'page' in e ? e.page : params.page })}
                onRowClick={uuid => navigate({ to: '/keys/$uuid', params: { uuid } })}
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} open={open} onClose={onClose} id="key_filters">
        <TableFilters options={filterOptions} onFilterChange={setFilter} activeFilter={filter} />
      </Drawer>
    </>
  )
}

export const Route = createFileRoute('/_app/keys/')({
  validateSearch: search =>
    validateSearchWithDeafults(search, {
      search: [],
      filter: [],
      params: {
        page: 1,
        pageSize: 10,
        sortOrder: 'NONE',
        sortBy: 'MARKING',
      },
    }),
  beforeLoad: ({ context }) => {
    if (!context.user.hasPermissions('KEY', PermissionLevel.LIST)) {
      throw redirect({
        to: '/no-access',
      })
    }
  },
  loaderDeps: ({ search: { search, filter, params } }) => ({ search, filter, params }),
  component: KeyList,
})
