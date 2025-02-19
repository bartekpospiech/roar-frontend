import { keyListUrl, keyUrl } from '../constants'

import { request } from '../utils'
import { KeyResult, Methods, SearchKeysResponse } from '../types'

type KeyListRequest = {
  limit: number
  page: number
  status: string[]
  type: string[]
  searchValue: string
}

export const fetchKeyList = async ({ limit, page }: KeyListRequest): Promise<SearchKeysResponse> =>
  await request<unknown, SearchKeysResponse>({
    method: Methods.post,
    url: keyListUrl(),
    params: {
      'page-size': limit,
      page: page,
    },
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const fetchKey = async ({ uuid }: { uuid: string }): Promise<KeyResult> =>
  await request<unknown, KeyResult>({
    method: Methods.get,
    url: keyUrl({ uuid }),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })
