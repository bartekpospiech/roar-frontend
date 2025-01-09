import { cylinderListUrl, cylinderUrl } from '../constants'

import { request } from '../utils'
import { CylinderDetails, Methods, SearchCylindersResponse } from '../types'

type CylinderListRequest = {
  limit: number
  page: number
  status: string[]
  searchValue: string
}

export const fetchCylinderList = async ({ limit, page, status, searchValue }: CylinderListRequest): Promise<unknown> =>
  await request<unknown, SearchCylindersResponse>({
    method: Methods.get,
    url: cylinderListUrl,
    data: {
      _limit: limit,
      _page: page,
      status,
      name_like: searchValue,
    },
  })

export const fetchCylinder = async ({ uuid }: { uuid: string }): Promise<unknown> =>
  await request<unknown, CylinderDetails>({ method: Methods.get, url: cylinderUrl({ uuid }) })
