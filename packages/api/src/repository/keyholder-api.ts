import { keyholderUrl } from '../constants'
import { KeyholderMockResponse, Methods } from '../types'
import { request } from '../utils'

export const fetchKeyholder = async ({ uuid }: { uuid: string }): Promise<KeyholderMockResponse> =>
  await request<unknown, KeyholderMockResponse>({
    method: Methods.get,
    url: keyholderUrl({ uuid }),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })
