import { fetchSystemInfo } from '@roar/api'
import { useQuery } from '@tanstack/react-query'

import { queryKeys } from './keys'

export const useSystemInfo = () => {
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: fetchSystemInfo,
    queryKey: [queryKeys.GET_SYSTEM_INFO],
  })

  return { data, error, status, isError, isSuccess, isPending }
}
