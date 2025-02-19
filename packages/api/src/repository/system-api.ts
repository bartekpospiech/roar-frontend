import { systemInfoUrl, systemSessionUrl } from '../constants'
import { request } from '../utils'
import { AdministratorSession, Methods, SystemInfo } from '../types'

export const fetchSystemInfo = async (): Promise<SystemInfo> =>
  await request<unknown, SystemInfo>({
    method: Methods.get,
    url: systemInfoUrl,
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })

export const fetchSystemSession = async (): Promise<AdministratorSession> =>
  await request<unknown, AdministratorSession>({
    method: Methods.get,
    url: systemSessionUrl(),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })
