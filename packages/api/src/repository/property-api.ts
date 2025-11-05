import { activateMobileManagerUrl, deactivateMobileManagerUrl, editPropertyUrl } from '../constants'
import { propertyListUrl, propertyUrl, resendEmailUrl } from '../constants'

import { request } from '../utils'
import { Methods, PropertyDetails, PropertyDetailsUpdateRequest, SearchPropertyResponse } from '../types'
import { SearchProperty } from '../schemas'

type PropertyListResponse = SearchPropertyResponse & {
  headers: {
    'x-total-count': number
  }
}

type PropertyDetailsResponse = PropertyDetails & {
  headers: {
    etag: string
  }
}

export const fetchPropertyList = async ({
  params: { pageSize, sortBy, sortOrder, page },
  data,
}: SearchProperty): Promise<PropertyListResponse> =>
  await request<unknown, PropertyListResponse>({
    method: Methods.post,
    url: propertyListUrl(),
    params: {
      'page-size': pageSize,
      'sort-by': sortBy,
      'sort-order': sortOrder,
      page,
    },
    data,
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const fetchProperty = async ({ uuid }: { uuid: string }): Promise<PropertyDetailsResponse> =>
  await request<unknown, PropertyDetailsResponse>({
    method: Methods.get,
    url: propertyUrl({ uuid }),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const editProperty = async ({
  uuid,
  data,
  ifMatch,
}: {
  uuid: string
  data: PropertyDetailsUpdateRequest
  ifMatch: string
}) =>
  await request<PropertyDetailsUpdateRequest, unknown>({
    method: Methods.patch,
    url: editPropertyUrl({ uuid }),
    withCredentials: true,
    data,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
      'If-Match': ifMatch,
    },
  })

export const resendEmail = async ({ uuid, tenant_id }: { uuid: string; tenant_id: string }): Promise<unknown> =>
  await request<unknown, unknown>({
    method: Methods.post,
    url: resendEmailUrl({ uuid, tenant_id }),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
    data: {},
  })

export const activateMobileManager = async ({ uuid }: { uuid: string }): Promise<unknown> =>
  await request<unknown, unknown>({
    method: Methods.post,
    url: activateMobileManagerUrl({ uuid }),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
    data: {},
  })

export const deactivateMobileManager = async ({
  uuid,
  tenant_id,
}: {
  uuid: string
  tenant_id: string
}): Promise<unknown> =>
  await request<unknown, unknown>({
    method: Methods.post,
    url: deactivateMobileManagerUrl({ uuid, tenant_id }),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
    data: {},
  })
