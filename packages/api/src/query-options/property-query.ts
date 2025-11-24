import { queryOptions } from '@tanstack/react-query'
import { fetchProperty, fetchPropertyList } from '../repository'
import { TableState } from '@roar/utils'

export const propertyListQuery = (tableState: TableState) =>
  queryOptions({
    queryFn: () => fetchPropertyList(tableState),
    queryKey: ['property-list', tableState.params, tableState.filter, tableState.search],
  })

export const singlePropertyQuery = (uuid: string) =>
  queryOptions({
    queryFn: () => fetchProperty({ uuid }),
    queryKey: ['property', uuid],
  })
