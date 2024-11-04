import { fetchCylinderList } from '@roar/api'
import { useQuery } from '@tanstack/react-query'

import { queryKeys } from './keys.js'

export const useCylinders = ({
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
    queryFn: () => fetchCylinderList({ limit, page, status, type, searchValue }),
    queryKey: [queryKeys.CYLINDERS_LIST, [page, limit, status, type, searchValue]],
    enabled: !!page && !!limit && !!status && !!type,
  })

  return { data, error, status, isError, isSuccess, isPending }
}
