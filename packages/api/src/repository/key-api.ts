import { keyListUrl, keyUrl } from '../constants'

import { request } from '../utils'
import { Methods, SearchKeysResponse } from '../types'

type KeyListRequest = {
  limit: number
  page: number
  status: string[]
  type: string[]
  searchValue: string
}

export const fetchKeyList = async ({ limit, page, status, type, searchValue }: KeyListRequest): Promise<unknown> =>
  await request<unknown, SearchKeysResponse>({
    method: Methods.get,
    url: keyListUrl,
    data: {
      _limit: limit,
      _page: page,
      status,
      type,
      name_like: searchValue,
    },
  })

export const fetchKey = async ({ uuid }: { uuid: string }): Promise<unknown> =>
  await request<unknown, unknown>({ method: Methods.get, url: keyUrl({ uuid }) })
