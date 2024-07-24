import { propertyListUrl, propertylUrl } from '../constants'

import { request } from '../utils'
import { Methods } from '../types'

type PropertyListRequest = {
  limit: number
  page: number
  status: string[]
}

export const fetchPropertyList = async ({ limit, page, status }: PropertyListRequest): Promise<unknown> =>
  await request<unknown, unknown>({
    method: Methods.get,
    url: propertyListUrl,
    data: { _limit: limit, _page: page, status },
  })

export const fetchProperty = async ({ id }: { id: string }): Promise<unknown> =>
  await request<unknown, unknown>({ method: Methods.get, url: propertylUrl({ id }) })
