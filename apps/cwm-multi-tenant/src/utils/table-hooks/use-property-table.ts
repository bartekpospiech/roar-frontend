import { propertySortBySchema, PropertyStatus, SearchPropertyData, SearchPropertyParams } from '@roar/api'
import { PropertyColumn } from '@roar/utils'
import { useNavigate, useSearch } from '@tanstack/react-router'

export const usePropertyTable = () => {
  const { params, data } = useSearch({ from: '/properties' })
  const navigate = useNavigate({ from: '/properties' })

  const setParams = (params: SearchPropertyParams) => navigate({ search: { data, params } })
  const setData = (data: SearchPropertyData) => navigate({ search: { data, params } })

  const setPage = (page: number) => setParams({ ...params, page })
  const setPageSize = (pageSize: number) => setParams({ ...params, pageSize })
  const setSort = (sortOrder: 'ASC' | 'DESC' | null, sortBy: PropertyColumn) =>
    setParams({ ...params, sortOrder, sortBy: propertySortBySchema.parse(sortBy) })

  const convertToSearchObject = (key: string, value: string): SearchPropertyData => {
    switch (key) {
      case PropertyColumn.IDENTIFIER:
        return {
          identifier: value,
        }
      case PropertyColumn.LOCATION:
        return {
          location: value,
        }
      case PropertyColumn.STREET:
        return {
          street: value,
        }
      case PropertyColumn.ZIP_CODE:
        return {
          zipCode: value,
        }
      default:
        return {}
    }
  }

  const setSearch = (search: { key: string; value: string }[]) =>
    setData(
      search.reduce<SearchPropertyData>((acc, { key, value }) => ({ ...acc, ...convertToSearchObject(key, value) }), {
        status: data.status,
      })
    )

  const activeSearch = (() => {
    const active: { key: string; value: string }[] = []
    ;(Object.keys(data) as Array<keyof SearchPropertyData>).forEach(key => {
      if (data[key] === undefined) {
        return
      }
      switch (key) {
        case 'identifier':
          return active.push({ key: PropertyColumn.NAME, value: data[key] })
        case 'location':
          return active.push({ key: PropertyColumn.LOCATION, value: data[key] })
        case 'street':
          return active.push({ key: PropertyColumn.STREET, value: data[key] })
        case 'zipCode':
          return active.push({ key: PropertyColumn.ZIP_CODE, value: data[key] })
      }
    })
    return active
  })()

  const setStatusFilter = (status: PropertyStatus[]) => setData({ ...data, status })

  return {
    params,
    data,
    activeSearch,
    setPage,
    setPageSize,
    setSort,
    setSearch,
    setStatusFilter,
  }
}
