import { fetchKeyList } from '@roar/api'
import { useQuery } from '@tanstack/react-query'

import { queryKeys } from './keys'

export const useKeys = ({
  limit,
  page,
  status,
  type,
  searchValue,
}: {
  limit: number
  page: number
  status: string[]
  type: string[]
  searchValue: string
}) => {
  const { data, error, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchKeyList({ limit, page, status, type, searchValue }),
    queryKey: [queryKeys.KEYS_LIST, [page, limit, status, type, searchValue]],
    enabled: !!page && !!limit && !!status && !!type,
  })

  return { data, error, status, isError, isSuccess, isPending }
}
