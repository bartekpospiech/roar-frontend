import { CLIQConnectKey, keySortBySchema, KeyType, SearchKeysData, SearchKeysParams, Status } from '@roar/api'
import { KeyColumn } from '@roar/utils'
import { useNavigate, useSearch } from '@tanstack/react-router'

export const useKeysTable = () => {
  const { params, data } = useSearch({ from: '/keys' })
  const navigate = useNavigate({ from: '/keys' })

  const setParams = (params: SearchKeysParams) => navigate({ search: { data, params } })
  const setData = (data: SearchKeysData) => navigate({ search: { data, params } })

  const setPage = (page: number) => setParams({ ...params, page })
  const setPageSize = (pageSize: number) => setParams({ ...params, pageSize })
  const setSort = (sortOrder: 'ASC' | 'DESC' | null, sortBy: KeyColumn) =>
    setParams({ ...params, sortOrder, sortBy: keySortBySchema.parse(sortBy) })

  const convertToSearchObject = (key: string, value: string): SearchKeysData => {
    switch (key) {
      case KeyColumn.MARKING:
        return {
          marking: value,
        }
      case KeyColumn.NAME:
        return {
          name: value,
        }
      case KeyColumn.HANDED_OUT:
        return {
          assignedTo: {
            firstName: value,
          },
        }
      default:
        return {}
    }
  }

  const setSearch = (search: { key: string; value: string }[]) =>
    setData(
      search.reduce<SearchKeysData>((acc, { key, value }) => ({ ...acc, ...convertToSearchObject(key, value) }), {
        statuses: data.statuses,
        types: data.types,
        cliqConnectKeys: data.cliqConnectKeys,
      })
    )

  const activeSearch = (() => {
    const active: { key: string; value: string }[] = []
    ;(Object.keys(data) as Array<keyof SearchKeysData>).forEach(key => {
      if (data[key] === undefined) {
        return
      }
      switch (key) {
        case 'name':
          return active.push({ key: KeyColumn.NAME, value: data[key] })
        case 'marking':
          return active.push({ key: KeyColumn.MARKING, value: data[key] })
        case 'assignedTo':
          return (
            data[key].firstName !== undefined && active.push({ key: KeyColumn.HANDED_OUT, value: data[key].firstName })
          )
      }
    })
    return active
  })()

  const setTypesFilter = (types: KeyType[]) => setData({ ...data, types })
  const setConnectKeysFilter = (cliqConnectKeys: CLIQConnectKey[]) => setData({ ...data, cliqConnectKeys })
  const setStatusesFilter = (statuses: Status[]) => setData({ ...data, statuses })

  return {
    params,
    data,
    activeSearch,
    setPage,
    setPageSize,
    setSort,
    setSearch,
    setStatusesFilter,
    setTypesFilter,
    setConnectKeysFilter,
  }
}
