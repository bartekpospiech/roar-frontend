import { cylinderListUrl, cylinderUrl, editCylinderUrl } from '../constants'

import { request } from '../utils'
import { CylinderDetails, CylinderDetailsUpdate, Methods, SearchCylindersResponse } from '../types'
import { cylinderTableTransform, TableState } from '@roar/utils'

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

export const fetchCylinderList = async (tableState: TableState, propertyUuid?: string): Promise<CylinderResponse> => {
  const { params, data } = cylinderTableTransform.parse(tableState)

  return await request<unknown, CylinderResponse>({
    method: Methods.post,
    url: cylinderListUrl(),
    params,
    data: {
      ...data,
      propertyUuid,
    },
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })
}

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
