import { fetchKey, fetchKeyList } from '@roar/api'
import { useQuery } from '@tanstack/react-query'

import { useSearchForm } from '@/components'
import { keysState, tagsKeysState } from '@/store'

import { queryKeys } from './keys'

export const useKeys = ({
  limit,
  page,
  sortByFilter,
  sortOrderFilter,
  typeFilter,
  statusFilter,
}: {
  limit: number
  page: number
  sortByFilter: string
  sortOrderFilter: string
  typeFilter: string[]
  statusFilter: string[]
}) => {
  const { tags } = useSearchForm({ searchFormState: keysState, tagsState: tagsKeysState })

  const { data, error, isError, isSuccess, isPending } = useQuery({
    queryFn: () =>
      fetchKeyList({
        limit,
        page,
        sortByFilter,
        sortOrderFilter,
        typeFilter,
        statusFilter,
        nameFilter: tags[0],
      }),
    queryKey: [queryKeys.KEYS_LIST, [page, limit, sortByFilter, sortOrderFilter, typeFilter, statusFilter, tags[0]]],
    enabled: !!page && !!limit && !!sortByFilter && !!sortOrderFilter && !!typeFilter && !!statusFilter,
  })

  const count = data?.headers['x-total-count'] ?? 0

  return { data, error, isError, isSuccess, isPending, count }
}

export const useSingleKey = ({ uuid }: { uuid: string }) => {
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchKey({ uuid }),
    queryKey: [queryKeys.KEY, uuid],
  })

  return { data, error, status, isError, isSuccess, isPending }
}
