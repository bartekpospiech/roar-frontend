import { PermissionLevel, propertyListQuery, PropertyResult } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Box, Breadcrumb, ColumnDef, Container, Drawer, Heading, Image, Table, useDisclosure } from '@roar/ui'
import { PropertyColumn, propertyFilterOptions, propertySearchOptions, validateSearchWithDeafults } from '@roar/utils'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { useMemo } from 'react'

import { EmptyState, SearchForm, TableFilters } from '@/components'
import { basePath } from '@/constants'
import { useTableState, useTableStateProps } from '@/hooks'
import {
  propertyIdentifierColumn,
  propertyLocationColumn,
  propertyNameColumn,
  propertyStatusColumn,
  propertyStreetColumn,
  propertyZipCodeColumn,
} from '@/utils'

const PropertyList = () => {
  const { i18n, t } = useTranslation()
  const { open, onOpen, onClose } = useDisclosure()
  const propertyColumns = useMemo<ColumnDef<PropertyResult>[]>(
    () =>
      [
        propertyIdentifierColumn(t),
        propertyNameColumn(t),
        propertyLocationColumn(t),
        propertyStreetColumn(t),
        propertyZipCodeColumn(t),
        propertyStatusColumn(t),
      ] as ColumnDef<PropertyResult>[],
    [i18n.language]
  )

  const navigate = useNavigate({ from: '/properties' })
  const { search, filter, params, setParams, setSearch, setFilter } = useTableState()
  const { data, isPending } = useQuery(propertyListQuery({ search, filter, params }))
  const count = data?.headers['x-total-count'] ?? 0

  const { sorting, onSortingChange, page, pageSize, limit, setLimit, onPageChange } = useTableStateProps(
    params,
    setParams,
    { defaultSortBy: PropertyColumn.IDENTIFIER }
  )

  const searchFormOptions = propertySearchOptions(t)
  const filterOptions = propertyFilterOptions(t)

  const filtersCount = filter.reduce((count, { values }) => count + values.length, 0)
  return (
    <>
      <Container p={4} fluid>
        <Breadcrumb paths={[{ label: t('home'), to: '/dashboard' }, { label: t('properties') }]} />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('property_list')}
        </Heading>
        <Box bg="white" p={4} borderRadius="sm">
          <SearchForm
            optionsSchema={searchFormOptions}
            onFilterClick={onOpen}
            onSearchChange={setSearch}
            activeSearch={search}
            activeFiltersCount={filtersCount}
          />
          <Box mt={4}>
            {data?.properties?.length === 0 ? (
              <EmptyState
                title={t('empty_state_properties.title')}
                description={t('empty_state_properties.description')}
                image={<Image src={`/${basePath}/assets/no_results.svg`} alt="Empty State" />}
              />
            ) : (
              <Table
                sorting={sorting}
                onSortingChange={onSortingChange}
                data={data?.properties || []}
                columns={propertyColumns}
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
                onRowClick={uuid => navigate({ to: '/properties/$uuid', params: { uuid } })}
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

export const Route = createFileRoute('/_app/properties/')({
  validateSearch: validateSearchWithDeafults({
    search: [],
    filter: [],
    params: {
      page: 1,
      pageSize: 10,
      sortOrder: 'DESC',
      sortBy: PropertyColumn.IDENTIFIER,
    },
  }),
  beforeLoad: ({ context }) => {
    if (!context.user.hasPermissions('VISITOR', PermissionLevel.LIST)) {
      throw redirect({
        to: '/no-access',
      })
    }
  },
  loaderDeps: ({ search: { search, filter, params } }) => ({ search, filter, params }),
  component: PropertyList,
})
