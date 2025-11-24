import { queryOptions } from '@tanstack/react-query'
import { fetchKey, fetchKeyList } from '../repository'
import { TableState } from '@roar/utils'

export const keyListQuery = (tableState: TableState) =>
  queryOptions({
    queryFn: () => fetchKeyList(tableState),
    queryKey: ['key-list', tableState.params, tableState.filter, tableState.search],
  })

export const singleKeyQuery = (uuid: string) =>
  queryOptions({
    queryFn: () => fetchKey({ uuid }),
    queryKey: ['key', uuid],
  })
