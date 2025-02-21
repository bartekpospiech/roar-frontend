import { fetchKey, fetchKeyList } from '@roar/api'
import { useQuery } from '@tanstack/react-query'

import { queryKeys } from './keys'

export const useKeys = ({
  limit,
  page,
  sortByFilter,
  sortOrderFilter,
  searchValue,
  typeFilter,
  statusFilter,
}: {
  limit: number
  page: number
  searchValue: string
  sortByFilter: string
  sortOrderFilter: string
  typeFilter: string[]
  statusFilter: string[]
}) => {
  const { data, error, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchKeyList({ limit, page, sortByFilter, sortOrderFilter, typeFilter, statusFilter, searchValue }),
    queryKey: [
      queryKeys.KEYS_LIST,
      [page, limit, sortByFilter, sortOrderFilter, typeFilter, statusFilter, searchValue],
    ],
    enabled: !!page && !!limit && !!sortByFilter && !!sortOrderFilter && !!typeFilter && !!statusFilter,
  })

  return { data, error, isError, isSuccess, isPending }
}

export const useSingleKey = ({ uuid }: { uuid: string }) => {
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchKey({ uuid }),
    queryKey: [queryKeys.KEY, uuid],
  })

  return { data, error, status, isError, isSuccess, isPending }
}
