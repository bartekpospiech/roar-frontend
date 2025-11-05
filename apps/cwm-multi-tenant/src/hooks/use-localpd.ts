import { fetchLocalPDBasicInfo, fetchLocalPDExtendedInfo, intiateLocalPDExtendedInfo } from '@roar/api'
import { useMutation, useQuery, useQueryClient, useSuspenseQuery } from '@tanstack/react-query'
import debounce from 'lodash.debounce'

import { mutationKeys, queryKeys } from './keys'

export const useLocalPD = () => {
  const { data, error, status, isError, refetch, isSuccess, isPending } = useSuspenseQuery({
    queryFn: fetchLocalPDBasicInfo,
    queryKey: [queryKeys.LOCALPD],
    staleTime: 0,
  })

  return { data, error, status, isError, isSuccess, isPending, refetch }
}

export const useInitiateLocalPDExtendedInfo = () => {
  const queryClient = useQueryClient()
  const { data, mutate, isPending } = useMutation({
    mutationFn: intiateLocalPDExtendedInfo,
    mutationKey: [mutationKeys.LOCALPD_EXTENDED_INITIATE],
    onSuccess(data) {
      if (data && data.status === 'SUCCESS') {
        queryClient.prefetchQuery({
          queryKey: [queryKeys.LOCALPD_EXTENDED],
          queryFn: fetchLocalPDExtendedInfo,
        })
      }
    },
  })

  return { intiateLocalPDExtendedInfoStatus: data?.status, mutate, isPending }
}

export const useGetLocalPDExtendedInfo = () => {
  const { data: basicInfo } = useLocalPD()
  const { isPending: intiateLocalPDExtendedInfoStatus } = useInitiateLocalPDExtendedInfo()
  const { data, error, status, isError, refetch, isSuccess, isPending } = useQuery({
    queryFn: fetchLocalPDExtendedInfo,
    queryKey: [queryKeys.LOCALPD_EXTENDED],
    enabled: intiateLocalPDExtendedInfoStatus && basicInfo?.key1?.status === 'SUCCESS',
  })

  if (data?.status === 'WAITING' && basicInfo?.key1?.status === 'SUCCESS') {
    debounce(() => refetch(), 1000)()
  }

  return { data, error, status, isError, isSuccess, isPending, refetch }
}
