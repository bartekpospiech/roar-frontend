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
  IconButton,
  Table,
  Tag,
  Text,
  Tooltip,
  useControllableState,
  useDisclosure,
} from '@roar/ui'
import { useMemo } from 'react'

import { CylinderListFilters, SearchForm, useSearchForm } from '@/components'
import { useCylinders } from '@/hooks'
import { cylindersState, tagsCylindersState } from '@/store'

type RowData = {
  doubleCylinder: boolean
  typeSideA: string | null
  typeSideB: string | null
  marking: string
  name: string
  status: string
  assignedTo?: {
    firstName: string
    lastName: string
  }
  pendingUpdates: boolean
}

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
  const { t } = useTranslation('keys')
  const count = JSON.parse(sessionStorage.getItem('count') || '0')
  const { isOpen, onOpen, onClose } = useDisclosure()
  const keysColumns = useMemo<ColumnDef<RowData>[]>(
    () => [
      {
        header: t('type'),
        accessorFn: row => {
          const { doubleCylinder, typeSideA, typeSideB } = row
          return { doubleCylinder, typeSideA, typeSideB }
        },
        id: 'Type',
        cell: ({ getValue }) => {
          const { doubleCylinder, typeSideA, typeSideB } = getValue() as RowData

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
            <IconButton
              aria-label={doubleCylinder ? t('double_cylinder') : t('single_cylinder')}
              bg="brand.100"
              size="sm"
              variant="round"
              position="static"
              isRound
              icon={icon}
            />
          )
        },
        enableSorting: false,
      },
      {
        header: t('marking'),
        accessorKey: 'marking',
        id: 'Marking',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={48} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('name'),
        accessorKey: 'name',
        id: 'Name',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('location'),
        accessorKey: 'location',
        id: 'Location',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('group'),
        accessorKey: 'group',
        id: 'Group',
        cell: ({ getValue }) => (
          <Text noOfLines={1} w={60} fontSize="sm">
            {getValue() as string}
          </Text>
        ),
      },
      {
        header: t('status'),
        accessorKey: 'status',
        id: 'Status',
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
          return <Tag label={formatLabel(value)} size="sm" fontWeight="bold" variant={variant} />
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
        accessorFn: row => row.pendingUpdates,
        cell: ({ getValue }) => {
          const value = getValue() as string
          const iconStatus = JobStatusIconMap[value] || null
          return (
            <Tooltip hasArrow label={t(`job-status.${value}`)} offset={[0, 6]} placement="bottom-start" fontSize="sm">
              {iconStatus}
            </Tooltip>
          )
        },
        id: 'Pending Update',
        enableSorting: false,
      },
    ],
    [t]
  )

  const [page, setPage] = useControllableState<number>({
    defaultValue: 1,
  })
  const [limit, setLimit] = useControllableState<number>({
    defaultValue: 10,
  })
  const [status, setStatus] = useControllableState<string[]>({
    defaultValue: [],
  })
  const [type, setType] = useControllableState<string[]>({
    defaultValue: [],
  })
  const handleSetLimit = (limit: string | number) => {
    if (typeof limit === 'string') {
      setLimit(Number(limit))
    } else {
      setLimit(limit)
    }
  }
  const searchForm = useSearchForm({ searchFormState: cylindersState, tagsState: tagsCylindersState })

  const searchValue = searchForm.tags ? searchForm.tags[0] : ''
  const { data, isPending } = useCylinders({ limit, page, status, type, searchValue })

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
                { label: 'Name', id: 'name', value: 'name' },
                { label: 'Marking', id: 'marking', value: 'marking' },
                { label: 'Status', id: 'status', value: 'status' },
              ]}
              optionsFilter={[{ label: 'Type', id: 'type', value: 'type' }]}
              onFilterClick={onOpen}
              isDropdown
              isIcon
              isFilter
            />
          </Box>
          <Table
            data={data as RowData[]}
            columns={keysColumns}
            page={page}
            count={Number(count)}
            pageSize={limit}
            limit={limit.toString()}
            customizeHeader={t('customize_table')}
            customizeString={t('customize')}
            isLoading={isPending}
            isNavigate={true}
            setLimit={handleSetLimit}
            onChange={e => setPage('page' in e ? e.page : page)}
          />
        </Box>
      </Container>
      <Drawer header={t('filter')} isOpen={isOpen} onClose={onClose} id="cylinder_filters">
        <CylinderListFilters status={status} type={type} setStatus={setStatus} setType={setType} />
      </Drawer>
    </>
  )
}

export default CylinderList
