import { propertyListUrl, propertyUrl, resendEmailUrl } from '../constants'

import { request } from '../utils'
import { Methods, PropertyDetails, SearchPropertyResponse } from '../types'

type PropertyListRequest = {
  limit: number
  page: number
  sortByFilter: string
  sortOrderFilter: string
  statusFilter: string[]
  searchForm?: Record<string, string>
}

type PropertyListResponse = {
  properties: SearchPropertyResponse[]
  headers: {
    'x-total-count': number
  }
}

export const fetchPropertyList = async ({
  limit,
  page,
  statusFilter,
  sortByFilter,
  sortOrderFilter,
  searchForm,
}: PropertyListRequest): Promise<PropertyListResponse> =>
  await request<unknown, PropertyListResponse>({
    method: Methods.post,
    url: propertyListUrl(),
    params: {
      'page-size': limit,
      page: page,
      'sort-by': sortByFilter,
      'sort-order': sortOrderFilter,
    },
    data: {
      status: statusFilter,
      ...searchForm,
    },
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const fetchProperty = async ({ uuid }: { uuid: string }): Promise<PropertyDetails> =>
  await request<unknown, PropertyDetails>({
    method: Methods.get,
    url: propertyUrl({ uuid }),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const resendEmail = async ({ uuid }: { uuid: string }): Promise<unknown> =>
  await request<unknown, unknown>({
    method: Methods.post,
    url: resendEmailUrl({ uuid }),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
    data: {},
  })
