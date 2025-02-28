import { propertyListUrl, propertyUrl } from '../constants'

import { request } from '../utils'
import { Methods, PropertyDetails, SearchPropertyResponse } from '../types'

type PropertyListRequest = {
  limit: number
  page: number
  sortByFilter: string
  sortOrderFilter: string
  statusFilter: string[]
  nameFilter?: string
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
  nameFilter,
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
      name: nameFilter,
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
