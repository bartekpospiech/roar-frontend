import { localPdBasicInfoUrl, localPdExtendedInfoUrl } from '../constants'
import { KeyInLocalPdExtendedInfo, LocalPdBasicInfo, Methods } from '../types'
import { request } from '../utils'

export const fetchLocalPDBasicInfo = async (): Promise<LocalPdBasicInfo> =>
  await request<unknown, LocalPdBasicInfo>({
    method: Methods.get,
    url: localPdBasicInfoUrl(),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const intiateLocalPDExtendedInfo = async (): Promise<KeyInLocalPdExtendedInfo> =>
  await request<unknown, KeyInLocalPdExtendedInfo>({
    method: Methods.post,
    url: localPdExtendedInfoUrl(),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
    data: {},
  })

export const fetchLocalPDExtendedInfo = async (): Promise<KeyInLocalPdExtendedInfo> =>
  await request<unknown, KeyInLocalPdExtendedInfo>({
    method: Methods.get,
    url: localPdExtendedInfoUrl(),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })
