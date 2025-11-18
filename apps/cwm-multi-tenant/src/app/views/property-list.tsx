import { PropertyResult } from '@roar/api'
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
import { propertySearchOptions } from '@roar/utils'
import { useAtomValue } from 'jotai'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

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

const PropertyList = () => {
  const searchForm = useAtomValue(searchFormState)
  const { i18n, t } = useTranslation()
  const { open, onOpen, onClose } = useDisclosure()
  const { limit, page, handleSetLimit, handleSetPage } = useTablePagination()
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

  const [searchParams] = useSearchParams()

  const sortByFilter = searchParams.get('sort-by') || 'IDENTIFIER'
  const sortOrderFilter = searchParams.get('sort-order') || 'DESC'
  const statusFilter = searchParams.getAll('status')

  const { data, isPending, count } = useProperty({
    limit,
    page,
    sortByFilter,
    sortOrderFilter,
    statusFilter,
  })

  const [status, setStatus] = useState<string[]>(statusFilter)

  const searchFormOptions = {
    options: propertySearchOptions(t).map(option => ({
      ...option,
      isDisabled: searchForm.some(tag => tag.includes(option.value)),
    })),
  }

  return (
    <>
      <Container p={4} fluid>
        <Breadcrumb paths={[{ label: t('properties'), link: 'properties' }]} dashboardText={t('home')} />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('property_list')}
        </Heading>
        <Box bg="white" p={4} borderRadius="sm">
          <SearchForm options={searchFormOptions.options} onFilterClick={onOpen} isDropdown isIcon isFilter />
          <Box mt={4}>
            {data?.properties?.length === 0 ? (
              <EmptyState
                title={t('empty_state_properties.title')}
                description={t('empty_state_properties.description')}
                image={<Image src={`/${basePath}/assets/no_results.svg`} alt="Empty State" />}
              />
            ) : (
              <Table
                data={data?.properties || []}
                defaultSortBy="identifier"
                columns={propertyColumns}
                page={page}
                count={count}
                pageSize={limit}
                limit={limit.toString()}
                isLoading={isPending}
                setLimit={handleSetLimit}
                isNavigate={true}
                onPageChange={e => handleSetPage('page' in e ? e.page : page)}
                path="/properties/"
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} open={open} onClose={onClose} id="key_filters">
        <PropertyListFilters status={status} setStatus={setStatus} onFilterChange={() => handleSetPage(1)} />
      </Drawer>
    </>
  )
}

export default PropertyList
