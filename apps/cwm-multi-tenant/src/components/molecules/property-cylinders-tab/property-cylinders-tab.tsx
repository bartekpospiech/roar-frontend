import { CylinderResult } from '@roar/api'
import { useTranslation } from '@roar/locales'
import { ColumnDef, Table, useTablePagination } from '@roar/ui'
import { useParams, useSearch } from '@tanstack/react-router'
import { useSetAtom } from 'jotai'
import { useEffect, useMemo } from 'react'

import { NotFound } from '@/components'
import { useCylinders } from '@/hooks'
import { searchFormState } from '@/store'
import {
  cylinderLocationColumn,
  cylinderMarkingColumn,
  cylinderNameColumn,
  cylinderStatusColumn,
  cylinderTypeColumn,
} from '@/utils'

export const PropertyCylindersTab = () => {
  // const { t, i18n } = useTranslation(['cylinders'])
  // const { limit, page, handleSetLimit, handleSetPage } = useTablePagination()
  // const { uuid: propertyUuid } = useParams({ from: '/_app/properties/$uuid' })
  // const searchParams = useSearch({ from: '/_app/properties/$uuid' })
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
  //       <NotFound title={t('property_details.no_cylinders', { ns: 'properties' })} />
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
