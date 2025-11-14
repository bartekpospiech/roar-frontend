import { queryOptions } from '@tanstack/react-query'
import { fetchGlobalNotifications, fetchSystemInfo, fetchSystemSession, fetchSystemSettings } from '../repository'
import { AdministratorSession } from '../types'

export const sessionQuery = () =>
  queryOptions({
    queryFn: () => fetchSystemSession(),
    queryKey: ['session'],
    // staleTime: 1000 * 60 * 5,
  })

export const systemSettingsQuery = () =>
  queryOptions({
    queryFn: () => fetchSystemSettings(),
    queryKey: ['system-settings'],
  })

export const systemInfoQuery = () =>
  queryOptions({
    queryFn: () => fetchSystemInfo(),
    queryKey: ['system-info'],
  })

export const globalNotificationsQuery = () =>
  queryOptions({
    queryFn: () => fetchGlobalNotifications(),
    queryKey: ['notifications'],
  })
