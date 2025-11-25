import { queryOptions } from '@tanstack/react-query'
import { fetchKeyholder, fetchKeyholderList } from '../repository'
import { TableState } from '@roar/utils'

export const singleKeyholderQuery = (uuid: string) =>
  queryOptions({
    queryFn: () => fetchKeyholder({ uuid }),
    queryKey: ['keyholder', uuid],
  })

export const keyholderListQuery = (tableState: TableState) =>
  queryOptions({
    queryFn: () => fetchKeyholderList(tableState),
    queryKey: ['keyholder-list', tableState.params, tableState.filter, tableState.search],
  })
