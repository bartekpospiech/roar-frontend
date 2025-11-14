import { queryOptions } from '@tanstack/react-query'
import { fetchCylinder, fetchCylinderList } from '../repository'
import { TableState } from '../schemas'

export const cylinderListQuery = (tableState: TableState, propertyUuid?: string) =>
  queryOptions({
    queryFn: () => fetchCylinderList(tableState, propertyUuid),
    queryKey: ['cylinder-list', tableState.params, tableState.filter, tableState.search, propertyUuid],
  })

export const singleCylinderQuery = (uuid: string) =>
  queryOptions({
    queryFn: () => fetchCylinder({ uuid }),
    queryKey: ['cylinder', uuid],
  })
