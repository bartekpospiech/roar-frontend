import { CylinderResult } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { ColumnDef, Table, useTablePagination } from '@roar/ui'
import { useMemo } from 'react'
import { useParams, useSearchParams } from 'react-router'

import { NotFound } from '@/components'
import { useCylinders } from '@/hooks'
import { cylinderLocationColumn, cylinderMarkingColumn, cylinderNameColumn, cylinderTypeColumn } from '@/utils'

export const PropertyCylindersTab = () => {
  const { t } = useTranslation('properties')
  const { limit, page, handleSetLimit, handleSetPage } = useTablePagination()

  const { uuid: propertyUuid } = useParams<{ uuid: string }>()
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
    propertyUuid,
  })

  const keysColumns = useMemo<ColumnDef<CylinderResult>[]>(
    () =>
      [
        cylinderTypeColumn,
        cylinderMarkingColumn,
        cylinderNameColumn,
        cylinderLocationColumn,
      ] as ColumnDef<CylinderResult>[],
    []
  )

  return (
    <>
      {data?.cylinders.length === 0 ? (
        <NotFound title={t('property_details.no_cylinders')} />
      ) : (
        <Table
          isLoading={isPending}
          data={data?.cylinders || []}
          columns={keysColumns}
          defaultSortBy="name"
          page={page}
          count={count}
          pageSize={limit}
          limit={limit.toString()}
          isCustomize={false}
          isNavigate={true}
          setLimit={handleSetLimit}
          onPageChange={e => handleSetPage('page' in e ? e.page : page)}
          path="/cylinders/"
        />
      )}
    </>
  )
}
