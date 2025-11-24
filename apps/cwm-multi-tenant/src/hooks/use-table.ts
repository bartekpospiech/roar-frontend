import { TableParams, TableSingleFilter, TableSingleSearch, tableStateSchema } from '@roar/utils'
import { getRouteApi, useMatch } from '@tanstack/react-router'
import { SortingState } from '@tanstack/react-table'
import { Dispatch, SetStateAction, useCallback, useMemo } from 'react'

export const useTableState = () => {
  const { routeId } = useMatch({ strict: false })
  const { useSearch, useNavigate } = useMemo(() => getRouteApi(routeId), [routeId])
  const searchParams = useSearch()
  const navigate = useNavigate()

  const { search, filter, params } = tableStateSchema.parse(searchParams)

  const setSearch = useCallback(
    (updaterOrValue: SetStateAction<TableSingleSearch[]>) =>
      navigate({
        replace: true,
        search: prev => {
          const { search } = tableStateSchema.parse(prev)
          const nextSearch = typeof updaterOrValue === 'function' ? updaterOrValue(search) : updaterOrValue
          return { ...prev, search: nextSearch }
        },
      }),
    [navigate]
  )

  const setFilter = useCallback(
    (updaterOrValue: SetStateAction<TableSingleFilter[]>) =>
      navigate({
        replace: true,
        search: prev => {
          const { filter } = tableStateSchema.parse(prev)
          const nextFilter = typeof updaterOrValue === 'function' ? updaterOrValue(filter) : updaterOrValue
          return { ...prev, filter: nextFilter }
        },
      }),
    [navigate]
  )

  const setParams = useCallback(
    (updaterOrValue: SetStateAction<TableParams>) =>
      navigate({
        replace: true,
        search: prev => {
          const { params } = tableStateSchema.parse(prev)
          const nextParams = typeof updaterOrValue === 'function' ? updaterOrValue(params) : updaterOrValue
          return { ...prev, params: nextParams }
        },
      }),
    [navigate]
  )

  return { search, filter, params, setSearch, setFilter, setParams }
}

const useTableSortingState = (
  params: TableParams,
  onParamsChange: Dispatch<SetStateAction<TableParams>>,
  { defaultSortBy }: { defaultSortBy: string }
) => {
  const convertToSortingState = ({ sortOrder, sortBy }: TableParams) =>
    sortOrder === 'NONE' ? [] : [{ id: sortBy, desc: sortOrder === 'DESC' }]

  const getNextSortingState = (updaterOrValue: SetStateAction<SortingState>, prev: SortingState) =>
    typeof updaterOrValue === 'function' ? updaterOrValue(prev) : updaterOrValue

  const onSortingChange = useCallback(
    (updaterOrValue: SetStateAction<SortingState>) =>
      onParamsChange(prev => {
        const next = getNextSortingState(updaterOrValue, convertToSortingState(prev))

        if (next.length !== 0) {
          const [{ id, desc }] = next
          return {
            ...prev,
            sortOrder: desc ? 'DESC' : 'ASC',
            sortBy: id,
          }
        }

        return {
          ...prev,
          sortBy: defaultSortBy,
          sortOrder: 'DESC',
        }
      }),
    [onParamsChange]
  )

  const sorting = convertToSortingState(params)

  return {
    sorting,
    onSortingChange,
  }
}

export const useTableStateProps = (
  params: TableParams,
  onParamsChange: Dispatch<SetStateAction<TableParams>>,
  { defaultSortBy }: { defaultSortBy: string }
) => {
  const { sorting, onSortingChange } = useTableSortingState(params, onParamsChange, { defaultSortBy })

  const { page, pageSize } = params
  const limit = pageSize.toString()

  const setLimit = (pageSize: number) => onParamsChange(prev => ({ ...prev, pageSize }))
  const onPageChange = ({ page }: { page: number }) => onParamsChange(prev => ({ ...prev, page }))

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
