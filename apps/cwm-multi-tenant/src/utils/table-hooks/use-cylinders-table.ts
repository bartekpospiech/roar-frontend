import { cylinderSortBySchema, CylinderStatus, SearchCylindersData, SearchCylindersParams } from '@roar/api'
import { CylinderColumn } from '@roar/utils'
import { useNavigate, useSearch } from '@tanstack/react-router'

const convertToSearchObject = (key: string, value: string): SearchCylindersData => {
  switch (key) {
    case CylinderColumn.MARKING:
      return {
        marking: value,
      }
    case CylinderColumn.NAME:
      return {
        name: value,
      }
    case CylinderColumn.LOCATION:
      return {
        location: value,
      }
    case CylinderColumn.GROUP:
      return {
        group: value,
      }
    default:
      return {}
  }
}

export const useCylinderTable = () => {
  const { params, data } = useSearch({ from: '/cylinders' })
  const navigate = useNavigate({ from: '/cylinders' })

  const setParams = (params: SearchCylindersParams) => {
    navigate({ search: { data, params } })
  }
  const setData = (data: SearchCylindersData) => navigate({ search: { data, params } })

  const setPage = (page: number) => setParams({ ...params, page })
  const setPageSize = (pageSize: number) => setParams({ ...params, pageSize })
  const setSort = (sortOrder: 'ASC' | 'DESC' | null, sortBy: CylinderColumn) =>
    setParams({ ...params, sortOrder, sortBy: cylinderSortBySchema.parse(sortBy) })

  const setSearch = (search: { key: string; value: string }[]) =>
    setData(
      search.reduce<SearchCylindersData>((acc, { key, value }) => ({ ...acc, ...convertToSearchObject(key, value) }), {
        statuses: data.statuses,
      })
    )

  const setStatusesFilter = (statuses: CylinderStatus[]) => setData({ ...data, statuses })

  const activeSearch = (() => {
    const active: { key: string; value: string }[] = []
    ;(Object.keys(data) as Array<keyof SearchCylindersData>).forEach(key => {
      if (data[key] === undefined) {
        return
      }
      switch (key) {
        case 'name':
          return active.push({ key: CylinderColumn.NAME, value: data[key] })
        case 'location':
          return active.push({ key: CylinderColumn.LOCATION, value: data[key] })
        case 'group':
          return active.push({ key: CylinderColumn.GROUP, value: data[key] })
        case 'marking':
          return active.push({ key: CylinderColumn.MARKING, value: data[key] })
      }
    })
    return active
  })()

  return { params, data, activeSearch, setPage, setPageSize, setSort, setSearch, setStatusesFilter }
}
