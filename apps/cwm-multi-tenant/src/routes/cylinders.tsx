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
import { cylinderListParamsSchema } from '@/utils/table-hooks/cylinder-list-params'
import { useCylinderTable } from '@/utils/table-hooks/use-cylinders-table'

const CylinderList = () => {
  const searchForm = useAtomValue(searchFormState)
  const { t } = useTranslation('cylinders')
  const { open, onOpen, onClose } = useDisclosure()
  const keysColumns = useMemo<ColumnDef<CylinderResult>[]>(
    () =>
      [
        cylinderTypeColumn,
        cylinderMarkingColumn,
        cylinderNameColumn,
        cylinderLocationColumn,
        cylinderGroupColumn,
        cylinderStatusColumn,
        cylinderPendingUpdateColumn,
      ] as ColumnDef<CylinderResult>[],
    [t]
  )

  const { pageSize, page, sortBy, sortOrder, setTableState } = useCylinderTable()

  const { data, count, isPending } = useCylinders()

  const sortingState = [{ id: sortBy.toLowerCase(), desc: sortOrder === 'DESC' }]

  const columnIdToSortKey = (id: string) => {
    switch (id) {
      case 'marking':
        return 'MARKING'
      case 'name':
        return 'NAME'
    }
  }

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
                sorting={sortingState}
                onSortingChange={sorting => {
                  if (sorting.length !== 0) {
                    const [{ id, desc }] = sorting
                    setTableState({ sortBy: columnIdToSortKey(id), sortOrder: desc ? 'DESC' : 'ASC' })
                  }
                }}
                data={data?.cylinders || []}
                defaultSortBy="marking"
                columns={keysColumns}
                page={page}
                count={count}
                pageSize={pageSize}
                limit={pageSize.toString()}
                customizeHeader={t('customize_table')}
                customizeString={t('customize')}
                isLoading={isPending}
                isNavigate={true}
                setLimit={limit => setTableState({ pageSize: limit })}
                onPageChange={e => setTableState({ page: 'page' in e ? e.page : page })}
                path="/cylinders/"
              />
            )}
          </Box>
        </Box>
      </Container>
      <Drawer header={t('filter')} open={open} onClose={onClose} id="cylinder_filters">
        <CylinderListFilters />
      </Drawer>
    </>
  )
}

export const Route = createFileRoute('/cylinders')({
  component: CylinderList,
  validateSearch: search => cylinderListParamsSchema.parse(search),
})
