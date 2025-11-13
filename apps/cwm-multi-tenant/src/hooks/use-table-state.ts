import { TableParams, TableSingleFilter, TableSingleSearch } from '@roar/api'
import { getRouteApi } from '@tanstack/react-router'
import { useMemo } from 'react'

import { FileRoutesById } from '@/routeTree.gen'

type RouteIdWithTable = FileRoutesById['/_app/cylinders/' | '/_app/keys/' | '/_app/properties/']['id']

export const useTableState = (routeId: RouteIdWithTable) => {
  const { useSearch, useNavigate } = useMemo(() => getRouteApi(routeId), [routeId])
  const { search, filter, params } = useSearch()
  const navigate = useNavigate()

  const setSearch = (search: TableSingleSearch[]) => navigate({ search: prev => ({ ...prev, search }) })

  const setFilter = (filter: TableSingleFilter[]) => navigate({ search: prev => ({ ...prev, filter }) })

  const setParams = (params: TableParams) => navigate({ search: prev => ({ ...prev, params }) })

  return { search, filter, params, setSearch, setFilter, setParams }
}
