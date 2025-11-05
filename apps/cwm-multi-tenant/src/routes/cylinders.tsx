import { CylinderResult } from '@roar/api'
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
import { cylinderSearchOptions } from '@roar/utils'
import { createFileRoute, useSearch } from '@tanstack/react-router'
import { useAtomValue } from 'jotai'
import { useMemo, useState } from 'react'

import { CylinderListFilters, EmptyState, SearchForm } from '@/components'
import { basePath } from '@/constants'
import { useCylinders } from '@/hooks'
import { searchFormState } from '@/store'
import {
  cylinderGroupColumn,
  cylinderLocationColumn,
  cylinderMarkingColumn,
  cylinderNameColumn,
  cylinderPendingUpdateColumn,
  cylinderStatusColumn,
  cylinderTypeColumn,
} from '@/utils'

const CylinderList = () => {
  const searchForm = useAtomValue(searchFormState)
  const { t, i18n } = useTranslation('cylinders')
  const { limit, page, handleSetLimit, handleSetPage } = useTablePagination()
  const { open, onOpen, onClose } = useDisclosure()
  const cylinderColumns = useMemo<ColumnDef<CylinderResult>[]>(
    () =>
      [
        cylinderTypeColumn(t),
        cylinderMarkingColumn(t),
        cylinderNameColumn(t),
        cylinderLocationColumn(t),
        cylinderGroupColumn(t),
        cylinderStatusColumn(t),
        cylinderPendingUpdateColumn(t),
      ] as ColumnDef<CylinderResult>[],
    [i18n.language]
  )

  const searchParams = useSearch({ from: '/cylinders' })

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

  const [status, setStatus] = useState<string[]>(statusFilter)

  const searchFormOptions = {
    options: cylinderSearchOptions(t).map(option => ({
      ...option,
      isDisabled: searchForm.some(tag => tag.includes(option.value)),
    })),
  }

  return (
    <>
      <Container p={4} fluid>
        <Breadcrumb paths={[{ label: 'cylinder list', link: 'cylinders' }]} />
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
                defaultSortBy="marking"
                columns={cylinderColumns}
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
                path="/cylinders/"
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} open={open} onClose={onClose} id="cylinder_filters">
        <CylinderListFilters status={status} setStatus={setStatus} onFilterChange={() => handleSetPage(1)} />
      </Drawer>
    </>
  )
}

export const Route = createFileRoute('/cylinders')({
  component: CylinderList,
})
