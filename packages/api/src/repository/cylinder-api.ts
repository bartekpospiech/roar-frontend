import { cylinderListUrl, cylinderUrl } from '../constants'

import { request } from '../utils'
import { CylinderDetails, Methods, SearchCylindersResponse } from '../types'

type CylinderListRequest = {
  limit: number
  page: number
  sortByFilter: string
  sortOrderFilter: string
  statusFilter: string[]
  searchForm?: Record<string, string>
}

type CylinderResponse = {
  cylinders: SearchCylindersResponse[]
  headers: {
    'x-total-count': number
  }
}

export const fetchCylinderList = async ({
  limit,
  page,
  statusFilter,
  sortByFilter,
  sortOrderFilter,
  searchForm,
}: CylinderListRequest): Promise<CylinderResponse> =>
  await request<unknown, CylinderResponse>({
    method: Methods.post,
    url: cylinderListUrl(),
    params: {
      'page-size': limit,
      page: page,
      'sort-by': sortByFilter,
      'sort-order': sortOrderFilter,
    },
    data: {
      statuses: statusFilter,
      ...searchForm,
    },
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const fetchCylinder = async ({ uuid }: { uuid: string }): Promise<CylinderDetails> =>
  await request<string, CylinderDetails>({
    method: Methods.get,
    url: cylinderUrl({ uuid }),
    withCredentials: true,
    headers: { 'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token') },
  })
