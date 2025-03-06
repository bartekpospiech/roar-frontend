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
  Text,
  useControllableState,
  useDisclosure,
  useTablePagination,
} from '@roar/ui'
import { Tag } from '@roar/ui-v2'
import { formatLabel, variantMap } from '@roar/utils'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

import { EmptyState, PropertyListFilters, SearchForm } from '@/components'
import { basePath } from '@/constants'
import { useProperty } from '@/hooks'
import { propertiesState, tagsPropertiesState } from '@/store'

const PropertyList = (): JSX.Element => {
  const { t } = useTranslation('properties')
  const { isOpen, onOpen, onClose } = useDisclosure()
  const { limit, page, handleSetLimit, handleSetPage } = useTablePagination()
  const propertyColumns = useMemo<ColumnDef<PropertyResult>[]>(
    () => [
      {
        header: t('identifier'),
        accessorKey: 'identifier',
        id: 'identifier',
        cell: ({ getValue }) => (
          <Text noOfLines={1} maxW={48} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('property_details.location'),
        accessorKey: 'location',
        id: 'location',
        cell: ({ getValue }) => (
          <Text noOfLines={1} maxW={60} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('property_details.street'),
        accessorKey: 'address.street',
        id: 'street',
        cell: ({ getValue }) => (
          <Text noOfLines={1} maxW={60} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('property_details.zip_code'),
        accessorKey: 'address.zipCode',
        id: 'zip_code',
        cell: ({ getValue }) => (
          <Text noOfLines={1} maxW={48} fontSize="sm">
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
        enableSorting: false,
      },
    ],
    [t]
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

  const [status, setStatus] = useControllableState<string[]>({
    defaultValue: [],
  })

  return (
    <>
      <Container p={4} spacing={0}>
        <Breadcrumb paths={['properties']} />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('properties')}
        </Heading>
        <Box bg="white" p={4} borderRadius={'sm'}>
          <Box w="75%">
            <SearchForm
              searchFormState={propertiesState}
              tagsState={tagsPropertiesState}
              options={[
                { label: t('searchForm.identifier'), id: 'identifier', value: 'identifier' },
                { label: t('searchForm.city'), id: 'city', value: 'city' },
                { label: t('searchForm.location'), id: 'location', value: 'location' },
                { label: t('searchForm.street'), id: 'street', value: 'street' },
                { label: t('searchForm.zip_code'), id: 'zipcode', value: 'zipcode' },
              ]}
              onFilterClick={onOpen}
              isDropdown
              isIcon
              isFilter
            />
          </Box>
          <Box>
            {data?.properties.length === 0 ? (
              <EmptyState
                title={t('empty_state.title')}
                description={t('empty_state.description')}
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
                onChange={e => handleSetPage('page' in e ? e.page : page)}
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} isOpen={isOpen} onClose={onClose} id="key_filters">
        <PropertyListFilters status={status} setStatus={setStatus} />
      </Drawer>
    </>
  )
}

export default PropertyList
