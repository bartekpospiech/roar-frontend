import { notificationsUrl, systemInfoUrl, systemSessionUrl, systemSettingsUrl } from '../constants'
import { exitAuthenticated, request } from '../utils'
import {
  AdministratorSession,
  GlobalNotifications,
  Methods,
  SystemInfo,
  SystemSettings,
  UpcomingSystemMaintenanceNotification,
} from '../types'
import { isAxiosError } from 'axios'

type Notifications = {
  parameters?: {
    [key: string]: string | number | undefined
  }
  notifications: UpcomingSystemMaintenanceNotification[]
} & GlobalNotifications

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

export const fetchGlobalNotifications = async () =>
  await request<unknown, Notifications>({
    method: Methods.get,
    url: notificationsUrl(),
    withCredentials: true,
    headers: {
      'X-XSRF-TOKEN': sessionStorage.getItem('xsrf-token'),
    },
  })
