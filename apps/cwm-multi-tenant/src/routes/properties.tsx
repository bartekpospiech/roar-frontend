import { PropertyResult, searchPropertySchema } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Box, Breadcrumb, ColumnDef, Container, Drawer, Heading, Image, Table, useDisclosure } from '@roar/ui'
import { PropertyColumn, propertySearchOptions } from '@roar/utils'
import { createFileRoute } from '@tanstack/react-router'
import { useAtomValue } from 'jotai'
import { useMemo } from 'react'

import { EmptyState, PropertyListFilters, SearchForm } from '@/components'
import { basePath } from '@/constants'
import { useProperty } from '@/hooks'
import { searchFormState } from '@/store'
import {
  propertyIdentifierColumn,
  propertyLocationColumn,
  propertyNameColumn,
  propertyStatusColumn,
  propertyStreetColumn,
  propertyZipCodeColumn,
} from '@/utils'
import { usePropertyTable } from '@/utils/table-hooks/use-property-table'

const PropertyList = () => {
  const searchForm = useAtomValue(searchFormState)
  const { t } = useTranslation('properties')
  const { open, onOpen, onClose } = useDisclosure()
  const propertyColumns = useMemo<ColumnDef<PropertyResult>[]>(
    () =>
      [
        propertyIdentifierColumn,
        propertyNameColumn,
        propertyLocationColumn,
        propertyStreetColumn,
        propertyZipCodeColumn,
        propertyStatusColumn,
      ] as ColumnDef<PropertyResult>[],
    [t]
  )

  const {
    params: { pageSize, page, sortBy, sortOrder },
    data: searchData,
    setPageSize,
    setPage,
    setSort,
    setSearch,
    activeSearch,
  } = usePropertyTable()

  const { data, isPending, count } = useProperty({ params: { pageSize, page, sortBy, sortOrder }, data: searchData })

  const searchFormOptions = {
    options: propertySearchOptions(t).map(option => ({
      ...option,
      isDisabled: searchForm.some(tag => tag.includes(option.value)),
    })),
  }

  const sortingState = sortOrder === null ? [] : [{ id: sortBy, desc: sortOrder === 'DESC' }]

  return (
    <>
      <Container p={4} fluid>
        <Breadcrumb paths={[{ label: 'property list', link: 'properties' }]} />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('properties')}
        </Heading>
        <Box bg="white" p={4} borderRadius="sm">
          <SearchForm
            options={searchFormOptions.options}
            onFilterClick={onOpen}
            isDropdown
            isIcon
            isFilter
            onSearchChange={setSearch}
            activeSearch={activeSearch}
          />
          <Box mt={4}>
            {data?.properties?.length === 0 ? (
              <EmptyState
                title={t('empty_state.title')}
                description={t('empty_state.description')}
                image={<Image src={`/${basePath}/assets/no_results.svg`} alt="Empty State" />}
              />
            ) : (
              <Table
                sorting={sortingState}
                onSortingChange={sorting => {
                  if (sorting.length !== 0) {
                    const [{ id, desc }] = sorting
                    setSort(desc ? 'DESC' : 'ASC', id as PropertyColumn)
                  } else {
                    setSort(null, PropertyColumn.IDENTIFIER)
                  }
                }}
                data={data?.properties || []}
                defaultSortBy="identifier"
                columns={propertyColumns}
                page={page}
                count={count}
                pageSize={pageSize}
                limit={pageSize.toString()}
                isLoading={isPending}
                isNavigate={true}
                setLimit={setPageSize}
                onPageChange={e => setPage('page' in e ? e.page : page)}
                path="/properties/"
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} open={open} onClose={onClose} id="key_filters">
        <PropertyListFilters />
      </Drawer>
    </>
  )
}

export const Route = createFileRoute('/properties')({
  component: PropertyList,
  validateSearch: search => searchPropertySchema.parse(search),
})
