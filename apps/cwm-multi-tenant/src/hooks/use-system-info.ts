import { fetchSystemInfo, fetchSystemSession, fetchSystemSettings } from '@roar/api'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useMemo } from 'react'
import { useRecoilState } from 'recoil'

import { administartorStore, permissionStore } from '@/store'

import { queryKeys } from './keys'

export const useSystemInfo = () => {
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: fetchSystemInfo,
    queryKey: [queryKeys.GET_SYSTEM_INFO],
  })

  if (data) {
    sessionStorage.setItem('aaCompanyCode', data.aaCompanyCode.toString())
    sessionStorage.setItem('mksName', data.mksName.toString())
    sessionStorage.setItem('cKeyMarking', data.cKeyMarking.toString())
  }

  return { data, error, status, isError, isSuccess, isPending }
}

export const useSystemSession = () => {
  const [permissions, setPermissions] = useRecoilState(permissionStore)
  const [administrator, setAdministartor] = useRecoilState(administartorStore)
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: fetchSystemSession,
    queryKey: [queryKeys.GET_SYSTEM_SESSION],
  })

  useEffect(() => {
    if (isSuccess) {
      setPermissions(data.permissions)
      setAdministartor(data.administrator)
    }
  }, [data])

  const permissionsArray = useMemo(
    () => Object.entries(permissions).map(([key, value]) => `${key}:${value}`),
    [permissions]
  )

  return { administrator, permissions: permissionsArray, error, status, isError, isPending }
}

export const useSystemSettings = () => {
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: fetchSystemSettings,
    queryKey: [queryKeys.GET_SYSTEM_SETTINGS],
  })

  return { data, error, status, isError, isSuccess, isPending }
}
