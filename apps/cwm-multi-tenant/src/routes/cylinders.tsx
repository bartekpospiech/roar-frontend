import { CylinderResult, searchCylindersSchema } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { Box, Breadcrumb, ColumnDef, Container, Drawer, Heading, Image, Table, useDisclosure } from '@roar/ui'
import { CylinderColumn, cylinderSearchOptions } from '@roar/utils'
import { createFileRoute } from '@tanstack/react-router'
import { useMemo } from 'react'

import { CylinderListFilters, EmptyState, SearchForm } from '@/components'
import { basePath } from '@/constants'
import { useCylinders } from '@/hooks'
import {
  cylinderGroupColumn,
  cylinderLocationColumn,
  cylinderMarkingColumn,
  cylinderNameColumn,
  cylinderPendingUpdateColumn,
  cylinderStatusColumn,
  cylinderTypeColumn,
} from '@/utils'
import { useCylinderTable } from '@/utils/table-hooks/use-cylinders-table'
import i18n from '@roar/locales/src/i18n'

const CylinderList = () => {
  const { t } = useTranslation('cylinders')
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

  const {
    params: { pageSize, page, sortBy, sortOrder },
    data: searchData,
    setPageSize,
    setPage,
    setSort,
    setSearch,
    activeSearch,
  } = useCylinderTable()

  const { data, count, isPending } = useCylinders({ params: { pageSize, page, sortBy, sortOrder }, data: searchData })

  const sortingState = sortOrder === null ? [] : [{ id: sortBy, desc: sortOrder === 'DESC' }]

  const searchFormOptions = {
    options: cylinderSearchOptions(t).map(option => ({
      ...option,
      isDisabled: activeSearch.some(t => t.key.includes(option.value)),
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
                    setSort(desc ? 'DESC' : 'ASC', id as CylinderColumn)
                  } else {
                    setSort(null, CylinderColumn.MARKING)
                  }
                }}
                data={data?.cylinders || []}
                defaultSortBy="marking"
                columns={cylinderColumns}
                page={page}
                count={count}
                pageSize={pageSize}
                limit={pageSize.toString()}
                customizeHeader={t('customize_table')}
                customizeString={t('customize')}
                isLoading={isPending}
                isNavigate={true}
                setLimit={setPageSize}
                onPageChange={e => setPage('page' in e ? e.page : page)}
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
  validateSearch: search => searchCylindersSchema.parse(search),
})
