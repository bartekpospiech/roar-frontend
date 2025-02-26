import { CylinderResult } from '@roar/api'
import {
  CogWheelIcon,
  CylinderDoubleABIcon,
  CylinderDoubleEMIcon,
  CylinderDoubleMEIcon,
  CylinderEIcon,
  CylinderMIcon,
  RefreshIcon,
  StatusApprovalIcon,
  StatusCanceledIcon,
  StatusFinishedIcon,
  StatusOverflowIcon,
} from '@roar/icons'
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
  Tooltip,
  useControllableState,
  useDisclosure,
  useTablePagination,
} from '@roar/ui'
import { Tag } from '@roar/ui-v2'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'

import { CylinderListFilters, EmptyState, SearchForm } from '@/components'
import { useCylinders } from '@/hooks'
import { cylindersState, tagsCylindersState } from '@/store'

export const JobStatusIconMap: Record<string, JSX.Element | null> = {
  CREATED: <CogWheelIcon fill="primary.light" color="transparent" />,
  STARTED: <CogWheelIcon fill="transparent" color="primary.light" />,
  DONE: <StatusFinishedIcon color="transparent" />,
  FAILED: <StatusCanceledIcon color="transparent" />,
  CANCELLED: <StatusCanceledIcon color="transparent" />,
  PENDING_APPROVAL: <StatusApprovalIcon color="transparent" />,
  PENDING_CANCEL: <StatusCanceledIcon color="transparent" />,
  REJECTED: <StatusCanceledIcon color="transparent" />,
  REPLACED: <RefreshIcon fill="primary.light" color="transparent" w={6} h={6} />,
  OVERFLOWED: <StatusOverflowIcon color="transparent" />,
}

const CylinderList = (): JSX.Element => {
  const { t } = useTranslation('cylinders')
  const { limit, page, handleSetLimit, handleSetPage } = useTablePagination()
  const { isOpen, onOpen, onClose } = useDisclosure()
  const keysColumns = useMemo<ColumnDef<CylinderResult>[]>(
    () => [
      {
        header: t('type'),
        accessorFn: row => {
          const { doubleCylinder, typeSideA, typeSideB } = row
          return { doubleCylinder, typeSideA, typeSideB }
        },
        id: 'type',
        cell: ({ getValue }) => {
          const { doubleCylinder, typeSideA, typeSideB } = getValue() as CylinderResult

          let icon
          if (doubleCylinder) {
            if (typeSideA === 'ELECTRONIC' && typeSideB === 'ELECTRONIC') {
              icon = <CylinderDoubleABIcon color="transparent" />
            } else if (typeSideA === 'ELECTRONIC' && typeSideB === 'MECHANICAL') {
              icon = <CylinderDoubleEMIcon color="transparent" />
            } else {
              icon = <CylinderDoubleMEIcon color="transparent" />
            }
          } else if (typeSideA === 'ELECTRONIC') {
            icon = <CylinderEIcon color="transparent" />
          } else {
            icon = <CylinderMIcon color="transparent" />
          }
          return (
            <Box
              aria-label={doubleCylinder ? t('double_cylinder') : t('single_cylinder')}
              p={1}
              display="flex"
              alignItems="center"
              justifyContent="start"
            >
              {icon}
            </Box>
          )
        },
        size: 12,
        enableSorting: false,
      },
      {
        header: t('marking'),
        accessorKey: 'marking',
        id: 'marking',
        cell: ({ getValue }) => (
          <Text noOfLines={1} maxW={48} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('name'),
        accessorKey: 'name',
        id: 'name',
        cell: ({ getValue }) => (
          <Text noOfLines={1} maxW={60} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('location'),
        accessorKey: 'location',
        id: 'location',
        cell: ({ getValue }) => (
          <Text noOfLines={1} maxW={60} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('group'),
        accessorKey: 'group',
        id: 'group',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={36} fontSize="sm">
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
          const variantMap: Record<string, 'subtle' | 'gray' | 'warning' | 'danger'> = {
            LOST: 'warning',
            BROKEN: 'danger',
            INSTALLED: 'subtle',
            IN_STOCK: 'gray',
          }
          const variant = variantMap[value] || 'gray'
          const formatLabel = (label: string) => {
            const lowerCasedLabel = label.toLowerCase()
            const words = lowerCasedLabel.split('_')
            words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1)
            return words.join(' ')
          }
          return (
            <Tag size="sm" fontWeight="bold" variant={variant}>
              {formatLabel(value)}
            </Tag>
          )
        },
        enableSorting: false,
      },
      {
        header: () => (
          <CogWheelIcon
            fill="primary.light"
            color="transparent"
            bg="brand.100"
            border="1px solid"
            borderColor="primary.light"
            borderRadius="full"
            p={0.5}
          />
        ),
        accessorFn: row => row.pendingUpdate,
        cell: ({ getValue }) => {
          const value = getValue() as string
          const iconStatus = JobStatusIconMap[value] || null
          return (
            <Tooltip hasArrow label={t(`job-status.${value}`)} offset={[0, 6]} placement="bottom-start" fontSize="sm">
              {iconStatus}
            </Tooltip>
          )
        },
        id: 'pending_update',
        enableSorting: false,
      },
    ],
    [t]
  )

  const [searchParams] = useSearchParams()

  const sortByFilter = searchParams.get('sort-by') || 'NAME'
  const sortOrderFilter = searchParams.get('sort-order') || 'ASC'
  const statusFilter = searchParams.getAll('status')

  const { data, count, isPending } = useCylinders({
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
        <Breadcrumb paths={['cylinder-list']} />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('cylinder_list')}
        </Heading>
        <Box bg="white" p={4} borderRadius={'sm'}>
          <Box w="75%">
            <SearchForm
              searchFormState={cylindersState}
              tagsState={tagsCylindersState}
              options={[
                { label: t('searchForm.name'), id: 'name', value: 'name' },
                { label: t('searchForm.marking'), id: 'marking', value: 'marking' },
                { label: t('searchForm.location'), id: 'location', value: 'location' },
                { label: t('searchForm.group'), id: 'group', value: 'group' },
              ]}
              onFilterClick={onOpen}
              isDropdown
              isIcon
              isFilter
            />
          </Box>
          <Box>
            {data?.cylinders.length === 0 ? (
              <EmptyState
                title={t('empty_state.title')}
                description={t('empty_state.description')}
                image={<Image src="/landlord/assets/no_results.svg" alt="Empty State" />}
              />
            ) : (
              <Table
                data={data?.cylinders || []}
                columns={keysColumns}
                page={page}
                count={count}
                pageSize={limit}
                limit={limit.toString()}
                customizeHeader={t('customize_table')}
                customizeString={t('customize')}
                isLoading={isPending}
                isNavigate={true}
                setLimit={handleSetLimit}
                onChange={e => handleSetPage('page' in e ? e.page : page)}
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} isOpen={isOpen} onClose={onClose} id="cylinder_filters">
        <CylinderListFilters status={status} setStatus={setStatus} />
      </Drawer>
    </>
  )
}

export default CylinderList
