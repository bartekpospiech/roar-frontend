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
import { propertiesState, tagsPropertiesState } from '@/store'

const PropertyList = (): JSX.Element => {
  const { t } = useTranslation(['keys', 'translation'])
  const { isOpen, onOpen, onClose } = useDisclosure()
  const count = JSON.parse(sessionStorage.getItem('count') || '0')
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const keysColumns = useMemo<ColumnDef<any, any>[]>(
    () => [
      {
        header: t('identifier', { ns: 'keys' }),
        accessorKey: 'identifier',
        id: 'Identifier',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={48} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: t('property_details.location', { ns: 'translation' }),
        accessorKey: 'location',
        id: 'Location',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: t('property_details.street', { ns: 'translation' }),
        accessorKey: 'street',
        id: 'Street',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: t('property_details.zip_code', { ns: 'translation' }),
        accessorKey: 'zipCode',
        id: 'Zip Code',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue()}
          </Text>
        ),
      },
      {
        header: t('status', { ns: 'keys' }),
        accessorKey: 'status',
        id: 'Status',
        cell: ({ getValue }) => {
          const value = getValue() as string
          const variantMap: Record<string, 'subtle' | 'gray' | 'warning' | 'danger'> = {
            LOST: 'warning',
            BROKEN: 'danger',
            HANDED_OUT: 'subtle',
            IN_STOCK: 'gray',
          }
          const variant = variantMap[value] || 'gray'
          const formatLabel = (label: string) => {
            const lowerCasedLabel = label.toLowerCase()
            const words = lowerCasedLabel.split('_')
            words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1)
            return words.join(' ')
          }
          return <Tag label={formatLabel(value)} size="sm" fontWeight="bold" variant={variant} />
        },
      },
    ],
    [t]
  )

  const [page, setPage] = useControllableState({
    defaultValue: 1,
  })
  const [limit, setLimit] = useControllableState({
    defaultValue: 10,
  })
  const [status, setStatus] = useControllableState<string[]>({
    defaultValue: [],
  })

  const { data, isPending } = useProperty({ limit, page, status })
  const handleSetLimit = (limit: string | number) => {
    if (typeof limit === 'string') {
      setLimit(Number(limit))
    } else {
      setLimit(limit)
    }
  }

  return (
    <>
      <Container p={4} spacing={0}>
        <Breadcrumb paths={['properties']} />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('properties', { ns: 'translation' })}
        </Heading>
        <Box bg="white" p={4} borderRadius={'sm'}>
          <Box w="75%">
            <SearchForm
              searchFormState={propertiesState}
              tagsState={tagsPropertiesState}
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
            isNavigate={true}
            onChange={e => setPage('page' in e ? e.page : page)}
          />
        </Box>
      </Container>
      <Drawer header={t('filter', { ns: 'keys' })} isOpen={isOpen} onClose={onClose} id="key_filters">
        <PropertyListFilters status={status} setStatus={setStatus} />
      </Drawer>
    </>
  )
}

export default PropertyList
