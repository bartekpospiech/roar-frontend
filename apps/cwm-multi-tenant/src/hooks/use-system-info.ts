import { fetchSystemSession, fetchSystemSettings } from '@roar/api'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useAtom } from 'jotai'
import { useEffect, useMemo } from 'react'

import { administartorStore, permissionStore } from '@/store'

import { queryKeys } from './keys'

export const useSystemSession = () => {
  const [permissions, setPermissions] = useAtom(permissionStore)
  const [administrator, setAdministartor] = useAtom(administartorStore)
  const { data, error, status, isError, isSuccess, isPending } = useSuspenseQuery({
    queryFn: fetchSystemSession,
    queryKey: [queryKeys.GET_SYSTEM_SESSION],
  })

  useEffect(() => {
    if (isSuccess) {
      setPermissions(data.permissions as { [key: string]: 'NONE' | 'READ' | 'WRITE' })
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
  const { data, error, status, isError, isSuccess, isPending } = useSuspenseQuery({
    queryFn: fetchSystemSettings,
    queryKey: [queryKeys.GET_SYSTEM_SETTINGS],
  })

  return { data, error, status, isError, isSuccess, isPending }
}
