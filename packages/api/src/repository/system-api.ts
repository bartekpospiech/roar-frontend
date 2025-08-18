import { systemInfoUrl, systemSessionUrl, systemSettingsUrl } from '../constants'
import { exitAuthenticated, request } from '../utils'
import { AdministratorSession, Methods, SystemInfo, SystemSettings } from '../types'
import { isAxiosError } from 'axios'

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
  }).catch(error => {
    if (isAxiosError(error) && error.status === 404) {
      exitAuthenticated()
    }
    return Promise.reject(error)
  })

export const fetchSystemSettings = async (): Promise<SystemSettings> =>
  await request<unknown, SystemSettings>({
    method: Methods.get,
    url: systemSettingsUrl(),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })
