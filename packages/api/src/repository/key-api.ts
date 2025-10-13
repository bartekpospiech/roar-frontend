import { keyListUrl, keyUrl, reportKeyBrokenUrl, reportKeyFoundUrl } from '../constants'

import { request } from '../utils'
import { DynamicKey, KeyDetails, KeyUpdate, Methods, SearchKeysRequest, SearchKeysResponse } from '../types'

type KeyListRequest = {
  limit: number
  page: number
  sortByFilter: string
  sortOrderFilter: string
  typeFilter: string[]
  statusFilter: string[]
  searchForm?: SearchKeysRequest
}

type KeyDetailsResponse = KeyDetails &
  DynamicKey & {
    headers: {
      etag: string
    }
  }

type KeyListResponse = SearchKeysResponse & {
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
      'max-pages': 2000,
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

export const editKey = async ({
  uuid,
  ifMatch,
  data,
}: {
  uuid: string
  ifMatch: string
  data: KeyUpdate
}): Promise<void> =>
  await request<KeyUpdate, void>({
    method: Methods.patch,
    url: keyUrl({ uuid }),
    data,
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
      'If-Match': ifMatch,
    },
  })

export const reportKeyFound = async ({ uuid, ifMatch }: { uuid: string; ifMatch: string }) =>
  await request<unknown, void>({
    method: Methods.post,
    url: reportKeyFoundUrl({ uuid }),
    data: {},
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
      'If-Match': ifMatch,
    },
  })

export const reportKeyBroken = async ({ uuid, ifMatch }: { uuid: string; ifMatch: string }) =>
  await request<unknown, unknown>({
    method: Methods.post,
    url: reportKeyBrokenUrl({ uuid }),
    data: {},
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
      'If-Match': ifMatch,
    },
  })
