import { cylinderListUrl, cylinderUrl, editCylinderUrl } from '../constants'

import { request } from '../utils'
import { CylinderDetails, CylinderDetailsUpdate, Methods, SearchCylindersResponse } from '../types'

type CylinderListRequest = {
  limit: number
  page: number
  sortByFilter: string
  sortOrderFilter: string
  propertyUuid?: string
  statusFilter: string[]
  searchForm?: Record<string, string>
}

type CylinderResponse = SearchCylindersResponse & {
  headers: {
    'x-total-count': number
  }
}

type CylinderDetailsResponse = CylinderDetails & {
  headers: {
    etag: string
  }
}

export const fetchCylinderList = async ({
  limit,
  page,
  statusFilter,
  sortByFilter,
  sortOrderFilter,
  propertyUuid,
  searchForm,
}: CylinderListRequest): Promise<CylinderResponse> =>
  await request<unknown, CylinderResponse>({
    method: Methods.post,
    url: cylinderListUrl(),
    params: {
      'max-pages': 2000,
      'page-size': limit,
      page: page,
      'sort-by': sortByFilter,
      'sort-order': sortOrderFilter,
    },
    data: {
      statuses: statusFilter,
      propertyUuid: propertyUuid,
      ...searchForm,
    },
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const fetchCylinder = async ({ uuid }: { uuid: string }): Promise<CylinderDetailsResponse> =>
  await request<string, CylinderDetailsResponse>({
    method: Methods.get,
    url: cylinderUrl({ uuid }),
    withCredentials: true,
    headers: { 'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token') },
  })

export const editCylinder = async ({
  uuid,
  data,
  ifMatch,
}: {
  uuid: string
  data: CylinderDetailsUpdate
  ifMatch: string
}) =>
  await request<CylinderDetailsUpdate, unknown>({
    method: Methods.patch,
    url: editCylinderUrl({ uuid }),
    withCredentials: true,
    data,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
      'If-Match': ifMatch,
    },
  })
