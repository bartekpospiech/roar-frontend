import { cylinderListUrl } from '../constants'

import { request } from '../utils'
import { Methods, SearchCylindersResponse } from '../types'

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
