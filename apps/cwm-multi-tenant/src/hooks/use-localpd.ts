import { fetchLocalPDBasicInfo, fetchLocalPDExtendedInfo, intiateLocalPDExtendedInfo } from '@roar/api'
import { useMutation, useQuery } from '@tanstack/react-query'

import { queryKeys } from './keys.js'

export const useLocalPD = () => {
  const { data, error, status, isError, refetch, isSuccess, isPending } = useQuery({
    queryFn: fetchLocalPDBasicInfo,
    queryKey: [queryKeys.LOCALPD],
  })

  return { data, error, status, isError, isSuccess, isPending, refetch }
}

export const useInitiateLocalPDExtendedInfo = () => {
  const { mutate, isPending } = useMutation({
    mutationFn: intiateLocalPDExtendedInfo,
  })
  return { mutate, isPending }
}

export const useGetLocalPDExtendedInfo = () => {
  const { data, error, status, isError, refetch, isSuccess, isPending } = useQuery({
    queryFn: fetchLocalPDExtendedInfo,
    queryKey: [queryKeys.LOCALPD_EXTENDED],
  })
  return { data, error, status, isError, isSuccess, isPending, refetch }
}
