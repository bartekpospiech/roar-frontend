import { propertyListUrl, propertylUrl } from '../constants'

import { request } from '../utils'
import { Methods, PropertyDetails, SearchPropertyResponse } from '../types'

type PropertyListRequest = {
  limit: number
  page: number
  status: string[]
}

export const fetchPropertyList = async ({ limit, page, status }: PropertyListRequest): Promise<unknown> =>
  await request<unknown, SearchPropertyResponse>({
    method: Methods.get,
    url: propertyListUrl,
    data: { _limit: limit, _page: page, status },
  })

export const fetchProperty = async ({ uuid }: { uuid: string }): Promise<unknown> =>
  await request<unknown, PropertyDetails>({ method: Methods.get, url: propertylUrl({ uuid }) })
