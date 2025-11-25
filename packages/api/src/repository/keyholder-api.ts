import { keyholderTableTransform, TableState } from '@roar/utils'
import { keyholderListUrl, keyholderUrl } from '../constants'
import { KeyholderMockResponse, Methods, SearchKeyHolderResponse } from '../types'
import { request } from '../utils'

type KeyholderResponse = SearchKeyHolderResponse & {
  headers: {
    'x-total-count': number
  }
}

export const fetchKeyholder = async ({ uuid }: { uuid: string }): Promise<KeyholderMockResponse> =>
  await request<unknown, KeyholderMockResponse>({
    method: Methods.get,
    url: keyholderUrl({ uuid }),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const fetchKeyholderList = async (tableState: TableState): Promise<KeyholderResponse> => {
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
