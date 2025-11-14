import { keyListQuery, KeyResult, PermissionLevel } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Box, Breadcrumb, ColumnDef, Container, Drawer, Heading, Image, Table, useDisclosure } from '@roar/ui'
import { keyFilterOptions, keySearchOptions } from '@roar/utils'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { useMemo } from 'react'

import { EmptyState, SearchForm, TableFilters } from '@/components'
import { basePath } from '@/constants'
import { useTableParams, useTableState } from '@/hooks'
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
  const { search, filter, params, setParams, setSearch, setFilter } = useTableState()
  const { data, isPending } = useQuery(keyListQuery({ search, filter, params }))
  const count = data?.headers['x-total-count'] ?? 0

  const { sorting, onSortingChange, page, pageSize, limit, setLimit, onPageChange } = useTableParams(
    params,
    setParams,
    { defaultSortBy: 'MARKING' }
  )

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
                sorting={sorting}
                onSortingChange={onSortingChange}
                data={data?.keys || []}
                columns={keysColumns}
                page={page}
                count={count}
                pageSize={pageSize}
                limit={limit}
                customizeHeader={t('customize_table')}
                customizeString={t('customize')}
                isLoading={isPending}
                isNavigate={true}
                setLimit={setLimit}
                onPageChange={onPageChange}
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
