import { fetchProperty, fetchPropertyList } from '@roar/api'
import { useQuery } from '@tanstack/react-query'

import { queryKeys } from './keys'

export const useProperty = ({ limit, page, status }: { limit: number; page: number; status: string[] }) => {
  const { data, error, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchPropertyList({ limit, page, status }),
    queryKey: [queryKeys.PROPERTY_LIST, [page, limit, status]],
    enabled: !!page && !!limit && !!status,
  })

  return { data, error, status, isError, isSuccess, isPending }
}

export const useSingleProperty = ({ uuid }: { uuid: string }) => {
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchProperty({ uuid }),
    queryKey: [queryKeys.PROPERTY, uuid],
  })

  return { data, error, status, isError, isSuccess, isPending }
}
