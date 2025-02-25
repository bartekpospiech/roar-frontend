import { keyListUrl, keyUrl } from '../constants'

import { request } from '../utils'
import { DynamicKey, KeyDetails, Methods, SearchKeysResponse } from '../types'

type KeyListRequest = {
  limit: number
  page: number
  sortByFilter: string
  sortOrderFilter: string
  typeFilter: string[]
  statusFilter: string[]
  nameFilter?: string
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
  nameFilter,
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
      name: nameFilter,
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
