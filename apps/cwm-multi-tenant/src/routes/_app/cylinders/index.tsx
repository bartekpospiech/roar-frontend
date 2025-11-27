import { cylinderListQuery, CylinderResult, PermissionLevel } from '@roar/api'
import { useTranslation } from '@roar/locales'
import i18n from '@roar/locales/src/i18n'
import { Box, Breadcrumb, ColumnDef, Container, Drawer, Heading, Image, Table, useDisclosure } from '@roar/ui'
import { CylinderColumn, cylinderFilterOptions, cylinderSearchOptions, validateSearchWithDeafults } from '@roar/utils'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { useMemo } from 'react'

import { EmptyState, SearchForm, TableFilters } from '@/components'
import { basePath } from '@/constants'
import { useTableState, useTableStateProps } from '@/hooks'
import {
  cylinderGroupColumn,
  cylinderLocationColumn,
  cylinderMarkingColumn,
  cylinderNameColumn,
  cylinderPendingUpdateColumn,
  cylinderStatusColumn,
  cylinderTypeColumn,
} from '@/utils'

const CylinderList = () => {
  const { t } = useTranslation()
  const { open, onOpen, onClose } = useDisclosure()
  const cylinderColumns = useMemo<ColumnDef<CylinderResult>[]>(
    () =>
      [
        cylinderTypeColumn(t),
        cylinderMarkingColumn(t),
        cylinderNameColumn(t),
        cylinderLocationColumn(t),
        cylinderGroupColumn(t),
        cylinderStatusColumn(t),
        cylinderPendingUpdateColumn(t),
      ] as ColumnDef<CylinderResult>[],
    [i18n.language]
  )

  const navigate = useNavigate({ from: '/cylinders' })
  const { search, filter, params, setParams, setSearch, setFilter } = useTableState()
  const { data, isPending } = useQuery(cylinderListQuery({ search, filter, params }))
  const count = data?.headers['x-total-count'] ?? 0

  const { sorting, onSortingChange, page, pageSize, limit, setLimit, onPageChange } = useTableStateProps(
    params,
    setParams,
    { defaultSortBy: CylinderColumn.MARKING }
  )

  const filtersCount = filter.reduce((count, { values }) => count + values.length, 0)

  const searchFormOptions = cylinderSearchOptions(t)
  const filterOptions = cylinderFilterOptions(t)

  return (
    <>
      <Container p={4} fluid>
        <Breadcrumb paths={[{ label: t('home'), to: '/dashboard' }, { label: t('cylinders') }]} />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('cylinder_list')}
        </Heading>
        <Box bg="white" p={4} borderRadius={'sm'}>
          <SearchForm
            optionsSchema={searchFormOptions}
            onFilterClick={onOpen}
            onSearchChange={setSearch}
            activeSearch={search}
            activeFiltersCount={filtersCount}
          />
          <Box mt={4}>
            {data?.cylinders.length === 0 ? (
              <EmptyState
                title={t('empty_state_cylinders.title')}
                description={t('empty_state_cylinders.description')}
                image={<Image src={`/${basePath}/assets/no_results.svg`} alt="Empty State" />}
              />
            ) : (
              <Table
                sorting={sorting}
                onSortingChange={onSortingChange}
                data={data?.cylinders || []}
                columns={cylinderColumns}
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
                onRowClick={uuid => navigate({ to: '/cylinders/$uuid', params: { uuid } })}
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} open={open} onClose={onClose} id="cylinder_filters">
        <TableFilters options={filterOptions} onFilterChange={setFilter} activeFilter={filter} />
      </Drawer>
    </>
  )
}

export const Route = createFileRoute('/_app/cylinders/')({
  validateSearch: validateSearchWithDeafults({
    search: [],
    filter: [],
    params: {
      page: 1,
      pageSize: 10,
      sortOrder: 'DESC',
      sortBy: CylinderColumn.MARKING,
    },
  }),
  beforeLoad: ({ context }) => {
    if (!context.user.hasPermissions('CYLINDER', PermissionLevel.LIST)) {
      throw redirect({
        to: '/no-access',
      })
    }
  },
  loaderDeps: ({ search: { search, filter, params } }) => ({ search, filter, params }),
  component: CylinderList,
})
