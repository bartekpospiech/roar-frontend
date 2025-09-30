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
  Tag,
  Text,
  Tooltip,
  useDisclosure,
  useTablePagination,
} from '@roar/ui'
import { cylinderSearchOptions, formatLabel, variantMap } from '@roar/utils'
import { useAtomValue } from 'jotai'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

import { CylinderListFilters, EmptyState, SearchForm } from '@/components'
import { basePath } from '@/constants'
import { useCylinders } from '@/hooks'
import { searchFormState } from '@/store'

export const JobStatusIconMap: Record<string, React.JSX.Element | null> = {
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

const CylinderList = (): React.JSX.Element => {
  const searchForm = useAtomValue(searchFormState)
  const { t } = useTranslation('cylinders')
  const { limit, page, handleSetLimit, handleSetPage } = useTablePagination()
  const { open, onOpen, onClose } = useDisclosure()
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
        size: 4,
        enableSorting: false,
      },
      {
        header: t('marking'),
        accessorKey: 'marking',
        id: 'marking',
        cell: ({ getValue }) => (
          <Text lineClamp={1} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('name'),
        accessorKey: 'name',
        id: 'name',
        cell: ({ getValue }) => (
          <Text lineClamp={1} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('location'),
        accessorKey: 'location',
        id: 'location',
        cell: ({ getValue }) => (
          <Text lineClamp={1} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('group'),
        accessorKey: 'group',
        id: 'group',
        cell: ({ getValue }) => (
          <Text lineClamp={1} fontSize="sm">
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
            <Tag size="sm" fontWeight="bold" minW={14} variant={variantMap[value] || 'gray'}>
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
          if (!iconStatus) {
            return null
          }
          return (
            <Tooltip
              showArrow
              content={t(`job-status.${value}`)}
              positioning={{ offset: { mainAxis: 0, crossAxis: 6 } }}
              placement="bottom-start"
              fontSize="sm"
            >
              <Box>{iconStatus}</Box>
            </Tooltip>
          )
        },
        id: 'pending_update',
        enableSorting: false,
        size: 4,
      },
    ],
    [t]
  )

  const [searchParams] = useSearchParams()

  const sortByFilter = searchParams.get('sort-by') || 'NAME'
  const sortOrderFilter = searchParams.get('sort-order') || 'DESC'
  const statusFilter = searchParams.getAll('status')

  const { data, count, isPending } = useCylinders({
    limit,
    page,
    sortByFilter,
    sortOrderFilter,
    statusFilter,
  })

  const [status, setStatus] = useState<string[]>([])

  const searchFormOptions = {
    options: cylinderSearchOptions(t).map(option => ({
      ...option,
      isDisabled: searchForm.some(tag => tag.includes(option.value)),
    })),
  }

  return (
    <>
      <Container p={4} fluid>
        <Breadcrumb paths={['cylinders']} />
        <Heading as="h1" fontSize="xl" mb={6} mt={4}>
          {t('cylinder_list')}
        </Heading>
        <Box bg="white" p={4} borderRadius={'sm'}>
          <SearchForm options={searchFormOptions.options} onFilterClick={onOpen} isDropdown isIcon isFilter />
          <Box mt={4}>
            {data?.cylinders.length === 0 ? (
              <EmptyState
                title={t('empty_state.title')}
                description={t('empty_state.description')}
                image={<Image src={`/${basePath}/assets/no_results.svg`} alt="Empty State" />}
              />
            ) : (
              <Table
                data={data?.cylinders || []}
                defaultSortBy="name"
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
                onPageChange={e => handleSetPage('page' in e ? e.page : page)}
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} open={open} onClose={onClose} id="cylinder_filters">
        <CylinderListFilters status={status} setStatus={setStatus} />
      </Drawer>
    </>
  )
}

export default CylinderList
