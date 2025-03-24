import { fetchSystemInfo, fetchSystemSession } from '@roar/api'
import { useQuery } from '@tanstack/react-query'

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
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: fetchSystemSession,
    queryKey: [queryKeys.GET_SYSTEM_SESSION],
  })

  return { data, error, status, isError, isSuccess, isPending }
}
