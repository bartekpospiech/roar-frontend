import { fetchProperty, fetchPropertyList } from '@roar/api'
import { useQuery } from '@tanstack/react-query'

import { queryKeys } from './keys'

export const useProperty = ({ limit, page }: { limit: number; page: number }) => {
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchPropertyList({ limit, page }),
    queryKey: [queryKeys.PROPERTY_LIST, [page, limit]],
    enabled: !!page && !!limit,
  })

  return { data, error, status, isError, isSuccess, isPending }
}

export const useSingleProperty = ({ id }: { id: string }) => {
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchProperty({ id }),
    queryKey: [queryKeys.PROPERTY, id],
  })

  return { data, error, status, isError, isSuccess, isPending }
}
