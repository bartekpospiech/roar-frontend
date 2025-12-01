import { KeyholderColumn, keyholderTableTransform, TableState } from '@roar/utils'
import { keyholderListUrl, keyholderUrl } from '../constants'
import { KeyHolderDetails, Methods, SearchKeyHolderResponse } from '../types'
import { request } from '../utils'

type KeyholderResponse = SearchKeyHolderResponse & {
  headers: {
    'x-total-count': number
  }
}

export const fetchKeyholder = async ({ uuid }: { uuid: string }): Promise<KeyHolderDetails> =>
  await request<unknown, KeyHolderDetails>({
    method: Methods.get,
    url: keyholderUrl({ uuid }),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const fetchKeyholderList = async (tableState: TableState): Promise<KeyholderResponse> => {
  const statusFilter = tableState.filter.find(({ name }) => name === KeyholderColumn.STATUS)

  if (!statusFilter || statusFilter.values.length === 0) {
    const nextStatusFilter = { name: KeyholderColumn.STATUS, values: ['ACTIVE'] }
    const nextFilter = [...tableState.filter.filter(({ name }) => name !== KeyholderColumn.STATUS), nextStatusFilter]
    tableState.filter = nextFilter
  }

  const { params, data } = keyholderTableTransform.parse(tableState)

  return await request<unknown, KeyholderResponse>({
    method: Methods.post,
    params,
    data,
    url: keyholderListUrl(),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })
}
