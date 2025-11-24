import { cylinderListQuery, CylinderResult } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { ColumnDef, Table } from '@roar/ui'
import { CylinderColumn, TableParams } from '@roar/utils'
import { useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from '@tanstack/react-router'
import { useMemo, useState } from 'react'

import { NotFound } from '@/components'
import { useTableStateProps } from '@/hooks'
import {
  cylinderLocationColumn,
  cylinderMarkingColumn,
  cylinderNameColumn,
  cylinderStatusColumn,
  cylinderTypeColumn,
} from '@/utils'

export const PropertyCylindersTab = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate({ from: '/properties/$uuid' })
  const [params, setParams] = useState<TableParams>({
    page: 1,
    pageSize: 10,
    sortOrder: 'DESC',
    sortBy: CylinderColumn.MARKING,
  })

  const { uuid: propertyUuid } = useParams({ from: '/_app/properties/$uuid' })
  const { data, isPending } = useQuery(cylinderListQuery({ search: [], filter: [], params }, propertyUuid))
  const count = data?.headers['x-total-count'] ?? 0
  const keysColumns = useMemo<ColumnDef<CylinderResult>[]>(
    () =>
      [
        cylinderTypeColumn(t),
        cylinderMarkingColumn(t),
        cylinderNameColumn(t),
        cylinderLocationColumn(t),
        cylinderStatusColumn(t),
      ] as ColumnDef<CylinderResult>[],
    [i18n.language]
  )

  const { sorting, onSortingChange, page, pageSize, limit, setLimit, onPageChange } = useTableStateProps(
    params,
    setParams,
    { defaultSortBy: CylinderColumn.MARKING }
  )

  return (
    <>
      {data?.cylinders.length === 0 ? (
        <NotFound title={t('property_details.no_cylinders')} />
      ) : (
        <Table
          sorting={sorting}
          onSortingChange={onSortingChange}
          isLoading={isPending}
          data={data?.cylinders || []}
          columns={keysColumns}
          page={page}
          count={count}
          pageSize={pageSize}
          limit={limit}
          isCustomize={false}
          isNavigate={true}
          setLimit={setLimit}
          onPageChange={onPageChange}
          onRowClick={uuid => navigate({ to: '/cylinders/$uuid', params: { uuid } })}
        />
      )}
    </>
  )
}
