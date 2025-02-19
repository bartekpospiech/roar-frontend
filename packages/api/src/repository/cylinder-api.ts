import { cylinderListUrl, cylinderUrl } from '../constants'

import { request } from '../utils'
import { CylinderDetails, CylinderResult, Methods, SearchCylindersResponse } from '../types'

type CylinderListRequest = {
  limit: number
  page: number
  status: string[]
  searchValue: string
}

export const fetchCylinderList = async ({
  limit,
  page,
  status,
  searchValue,
}: CylinderListRequest): Promise<SearchCylindersResponse> =>
  await request<unknown, SearchCylindersResponse>({
    method: Methods.post,
    url: cylinderListUrl(),
    params: {
      'page-size': limit,
      page: page,
    },
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const fetchCylinder = async ({ uuid }: { uuid: string }): Promise<CylinderResult> =>
  await request<unknown, CylinderResult>({
    method: Methods.get,
    url: cylinderUrl({ uuid }),
    withCredentials: true,
    headers: { 'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token') },
  })
