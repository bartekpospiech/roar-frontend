import { TableParams, TableSingleFilter, TableSingleSearch, tableStateSchema } from '@roar/api'
import { getRouteApi, useMatch } from '@tanstack/react-router'
import { SortingState, Updater } from '@tanstack/react-table'
import { useMemo } from 'react'

export const useTableState = () => {
  const { routeId } = useMatch({ strict: false })
  const { useSearch, useNavigate } = useMemo(() => getRouteApi(routeId), [routeId])
  const searchParams = useSearch()
  const navigate = useNavigate()

  const { search, filter, params } = tableStateSchema.parse(searchParams)

  const setSearch = (search: TableSingleSearch[]) =>
    navigate({
      search: prev => ({ ...prev, search }),
    })

  const setFilter = (filter: TableSingleFilter[]) =>
    navigate({
      search: prev => ({ ...prev, filter }),
    })

  const setParams = (params: TableParams) =>
    navigate({
      search: prev => ({ ...prev, params }),
    })

  return { search, filter, params, setSearch, setFilter, setParams }
}

export const useTableParams = (
  params: TableParams,
  onParamsChange: (next: TableParams) => void,
  { defaultSortBy }: { defaultSortBy: string }
) => {
  const sorting = params.sortOrder === 'NONE' ? [] : [{ id: params.sortBy, desc: params.sortOrder === 'DESC' }]

  const onSortingChange = (updaterOrValue: Updater<SortingState>) => {
    const next = typeof updaterOrValue === 'function' ? updaterOrValue(sorting) : updaterOrValue
    if (next && next.length !== 0) {
      const [{ id, desc }] = next
      onParamsChange({
        ...params,
        sortOrder: desc ? 'DESC' : 'ASC',
        sortBy: id,
      })
    } else {
      onParamsChange({
        ...params,
        sortOrder: 'NONE',
        sortBy: defaultSortBy,
      })
    }
  }

  const page = params.page
  const pageSize = params.pageSize
  const limit = params.pageSize.toString()

  const setLimit = (limit: number) =>
    onParamsChange({
      ...params,
      pageSize: limit,
    })

  const onPageChange = ({ page }: { page: number }) =>
    onParamsChange({
      ...params,
      page,
    })

  return {
    sorting,
    onSortingChange,
    page,
    pageSize,
    limit,
    setLimit,
    onPageChange,
  }
}
