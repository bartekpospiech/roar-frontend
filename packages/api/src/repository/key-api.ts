import { keyListUrl, keyUrl } from '../constants'

import { request } from '../utils'
import { DynamicKey, KeyDetails, Methods } from '../types'

type KeyListRequest = {
  limit: number
  page: number
  sortByFilter: string
  sortOrderFilter: string
  typeFilter: string[]
  statusFilter: string[]
  searchForm?: Record<string, string>
}

type KeyDetailsResponse = KeyDetails & DynamicKey

type KeyListResponse = {
  keys: KeyDetailsResponse[]
  headers: {
    'x-total-count': number
  }
}

export const fetchKeyList = async ({
  limit,
  page,
  typeFilter,
  statusFilter,
  sortByFilter,
  sortOrderFilter,
  searchForm,
}: KeyListRequest): Promise<KeyListResponse> =>
  await request<unknown, KeyListResponse>({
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
      ...searchForm,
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
