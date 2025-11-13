import { PermissionLevel, propertyListQuery, PropertyResult } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Box, Breadcrumb, ColumnDef, Container, Drawer, Heading, Image, Table, useDisclosure } from '@roar/ui'
import { propertyFilterOptions, propertySearchOptions } from '@roar/utils'
import { useQuery } from '@tanstack/react-query'
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { useMemo } from 'react'

import { EmptyState, SearchForm, TableFilters } from '@/components'
import { basePath } from '@/constants'
import { useTableState } from '@/hooks'
import {
  propertyIdentifierColumn,
  propertyLocationColumn,
  propertyNameColumn,
  propertyStatusColumn,
  propertyStreetColumn,
  propertyZipCodeColumn,
  validateSearchWithDeafults,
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
  const { search, filter, params, setParams, setSearch, setFilter } = useTableState('/_app/properties/')
  const { data, isPending } = useQuery(propertyListQuery({ search, filter, params }))
  const count = data?.headers['x-total-count'] ?? 0

  const sortingState = params.sortOrder === 'NONE' ? [] : [{ id: params.sortBy, desc: params.sortOrder === 'DESC' }]

  const searchFormOptions = propertySearchOptions(t)
  const filterOptions = propertyFilterOptions(t)

  return (
    <>
      <Container p={4} fluid>
        <Breadcrumb
          paths={[
            {
              label: t('dashboard'),
              to: '/dashboard',
            },
            {
              label: t('property_list'),
            },
          ]}
        />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('property_list')}
        </Heading>
        <Box bg="white" p={4} borderRadius="sm">
          <SearchForm
            options={searchFormOptions}
            onFilterClick={onOpen}
            onSearchChange={setSearch}
            activeSearch={search}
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
                sorting={sortingState}
                onSortingChange={sorting => {
                  if (sorting.length !== 0) {
                    const [{ id, desc }] = sorting
                    setParams({ ...params, sortOrder: desc ? 'DESC' : 'ASC', sortBy: id })
                  } else {
                    setParams({ ...params, sortOrder: 'NONE', sortBy: 'IDENTIFIER' })
                  }
                }}
                data={data?.properties || []}
                defaultSortBy="IDENTIFIER"
                columns={propertyColumns}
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
  validateSearch: search =>
    validateSearchWithDeafults(search, {
      search: [],
      filter: [],
      params: {
        page: 1,
        pageSize: 10,
        sortOrder: 'NONE',
        sortBy: 'IDENTIFIER',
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
