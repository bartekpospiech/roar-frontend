import { useTranslation } from '@roar/locales'
import {
  Box,
  Breadcrumb,
  ColumnDef,
  Container,
  Drawer,
  Heading,
  Table,
  Tag,
  Text,
  useControllableState,
  useDisclosure,
} from '@roar/ui'
import { useMemo } from 'react'

import { PropertyListFilters, SearchForm } from '@/components'
import { useProperty } from '@/hooks'
import { keysState, tagsKeysState } from '@/store'

const PropertyList = (): JSX.Element => {
  const { t } = useTranslation()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const count = JSON.parse(sessionStorage.getItem('count') || '0')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const keysColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        header: 'Identifier',
        accessorKey: 'identifier',
        id: 'Identifier',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={48} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: 'Location',
        accessorKey: 'location',
        id: 'Location',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: 'Street',
        accessorKey: 'street',
        id: 'Street',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: 'Zip Code',
        accessorKey: 'zipCode',
        id: 'Zip Code',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: 'Status',
        accessorKey: 'status',
        id: 'Status',
        cell: ({ getValue }) => <Tag label={getValue().replace('_', ' ')} size="sm" fontWeight="bold" />,
      },
    ],
    []
  )

  const [page, setPage] = useControllableState({
    defaultValue: 1,
  })
  const [limit, setLimit] = useControllableState({
    defaultValue: 10,
  })

  const { data, isPending } = useProperty({ limit, page })
  const handleSetLimit = (limit: string | number) => {
    if (typeof limit === 'string') {
      setLimit(Number(limit))
    } else {
      setLimit(limit)
    }
  }

  return (
    <>
      <Container p={4}>
        <Heading as="h1" fontSize="2xl">
          {t('properties')}
        </Heading>
        <Breadcrumb paths={['properties']} />
        <Box w="75%">
          <SearchForm
            searchFormState={keysState}
            tagsState={tagsKeysState}
            options={[
              { label: 'Name', id: 'name', value: 'name' },
              { label: 'Marking', id: 'marking', value: 'marking' },
              { label: 'Status', id: 'status', value: 'status' },
              { label: 'First name', id: 'firstName', value: 'firstName' },
              { label: 'Last name', id: 'lastName', value: 'lastName' },
            ]}
            optionsFilter={[{ label: 'Type', id: 'type', value: 'type' }]}
            onFilterClick={onOpen}
            isDropdown
            isIcon
            isFilter
          />
        </Box>
        <Table
          data={data as unknown[]}
          columns={keysColumns}
          page={page}
          count={Number(count)}
          pageSize={limit}
          limit={limit.toString()}
          isLoading={isPending}
          setLimit={handleSetLimit}
          onChange={e => setPage('page' in e ? e.page : page)}
        />
      </Container>
      <Drawer header="Filter" isOpen={isOpen} onClose={onClose} id="key_filters">
        <PropertyListFilters />
      </Drawer>
    </>
  )
}

export default PropertyList
