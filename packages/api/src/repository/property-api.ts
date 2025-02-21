import { propertyListUrl, propertyUrl } from '../constants'

import { request } from '../utils'
import { Methods, PropertyDetails, SearchPropertyResponse } from '../types'

type PropertyListRequest = {
  limit: number
  page: number
  status: string[]
}

export const fetchPropertyList = async ({ limit, page }: PropertyListRequest): Promise<unknown> =>
  await request<unknown, SearchPropertyResponse>({
    method: Methods.post,
    url: propertyListUrl(),
    params: {
      'page-size': limit,
      page: page,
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
