import { fetchLocalPDBasicInfo } from '@roar/api'
import { useQuery } from '@tanstack/react-query'

import { queryKeys } from './keys.js'

export const useLocalPD = () => {
  const { data, error, status, isError, refetch, isSuccess, isPending } = useQuery({
    queryFn: fetchLocalPDBasicInfo,
    queryKey: [queryKeys.LOCALPD],
  })

  return { data, error, status, isError, isSuccess, isPending, refetch }
}
