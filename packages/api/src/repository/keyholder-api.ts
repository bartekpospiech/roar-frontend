import { keyholderUrl } from '../constants'
import { KeyholderResponse, Methods } from '../types'
import { request } from '../utils'

export const fetchKeyholder = async ({ uuid }: { uuid: string }): Promise<KeyholderResponse> =>
  await request<unknown, KeyholderResponse>({
    method: Methods.get,
    url: keyholderUrl({ uuid }),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })
