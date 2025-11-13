import { CylinderResult } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { ColumnDef, Table, useTablePagination } from '@roar/ui'
import { useParams } from '@tanstack/react-router'
import { useSetAtom } from 'jotai'
import { useEffect, useMemo } from 'react'

import { NotFound } from '@/components'
import {
  cylinderLocationColumn,
  cylinderMarkingColumn,
  cylinderNameColumn,
  cylinderStatusColumn,
  cylinderTypeColumn,
} from '@/utils'

export const PropertyCylindersTab = () => {
  return 'to be refactored'
  // const { t, i18n } = useTranslation()
  // const { limit, page, handleSetLimit, handleSetPage } = useTablePagination()
  // const { uuid: propertyUuid } = useParams<{ uuid: string }>()
  // const [searchParams] = useSearchParams()
  // const setFormState = useSetAtom(searchFormState)
  // const sortByFilter = searchParams.get('sort-by') || 'NAME'
  // const sortOrderFilter = searchParams.get('sort-order') || 'DESC'
  // const statusFilter = searchParams.getAll('status')
  // const { data, count, isPending } = useCylinders({
  //   limit,
  //   page,
  //   sortByFilter,
  //   sortOrderFilter,
  //   statusFilter,
  //   propertyUuid,
  // })
  // const keysColumns = useMemo<ColumnDef<CylinderResult>[]>(
  //   () =>
  //     [
  //       cylinderTypeColumn(t),
  //       cylinderMarkingColumn(t),
  //       cylinderNameColumn(t),
  //       cylinderLocationColumn(t),
  //       cylinderStatusColumn(t),
  //     ] as ColumnDef<CylinderResult>[],
  //   [i18n.language]
  // )
  // useEffect(() => {
  //   setFormState([])
  // }, [])
  // return (
  //   <>
  //     {data?.cylinders.length === 0 ? (
  //       <NotFound title={t('property_details.no_cylinders')} />
  //     ) : (
  //       <Table
  //         isLoading={isPending}
  //         data={data?.cylinders || []}
  //         columns={keysColumns}
  //         defaultSortBy="marking"
  //         page={page}
  //         count={count}
  //         pageSize={limit}
  //         limit={limit.toString()}
  //         isCustomize={false}
  //         isNavigate={true}
  //         setLimit={handleSetLimit}
  //         onPageChange={e => handleSetPage('page' in e ? e.page : page)}
  //         path="/cylinders/"
  //       />
  //     )}
  //   </>
  // )
}
