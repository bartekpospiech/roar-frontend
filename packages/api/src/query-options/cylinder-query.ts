import { queryOptions } from '@tanstack/react-query'
import { fetchCylinder, fetchCylinderList } from '../repository'
import { TableState } from '../schemas'

export const cylinderListQuery = (tableState: TableState) =>
  queryOptions({
    queryFn: () => fetchCylinderList(tableState),
    queryKey: ['cylinder-list', tableState.params, tableState.filter, tableState.search],
  })

export const singleCylinderQuery = (uuid: string) =>
  queryOptions({
    queryFn: () => fetchCylinder({ uuid }),
    queryKey: ['cylinder', uuid],
  })
