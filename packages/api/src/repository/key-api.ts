import { keyListUrl, keyUrl } from '../constants'

import { request } from '../utils'
import { KeyDetails, Methods, SearchKeysResponse } from '../types'

type KeyListRequest = {
  limit: number
  page: number
  sortByFilter: string
  sortOrderFilter: string
  searchValue: string
  typeFilter: string[]
  statusFilter: string[]
}

type KeyDetailsResponse = KeyDetails & {
  firmwareVersion?: string
  currentLoalSize?: number
}

export const fetchKeyList = async ({
  limit,
  page,
  typeFilter,
  statusFilter,
  sortByFilter,
  sortOrderFilter,
}: KeyListRequest): Promise<SearchKeysResponse> =>
  await request<unknown, SearchKeysResponse>({
    method: Methods.post,
    url: keyListUrl(),
    params: {
      'page-size': limit,
      page: page,
      'sort-by': sortByFilter,
      'sort-order': sortOrderFilter,
    },
    data: {
      types: typeFilter,
      statuses: statusFilter,
    },
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const fetchKey = async ({ uuid }: { uuid: string }): Promise<KeyDetailsResponse> =>
  await request<string, KeyDetailsResponse>({
    method: Methods.get,
    url: keyUrl({ uuid }),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })
