import { fetchKey, fetchKeyList } from '@roar/api'
import { transformArrayToObject } from '@roar/utils'
import { useQuery } from '@tanstack/react-query'
import { useRecoilValue } from 'recoil'

import { searchFormState } from '@/store'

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
  const searchForm = useRecoilValue(searchFormState)

  const { data, error, isError, isSuccess, isPending } = useQuery({
    queryFn: () =>
      fetchKeyList({
        limit,
        page,
        sortByFilter,
        sortOrderFilter,
        typeFilter,
        statusFilter,
        searchForm: transformArrayToObject(searchForm),
      }),
    queryKey: [queryKeys.KEYS_LIST, [page, limit, sortByFilter, sortOrderFilter, typeFilter, statusFilter, searchForm]],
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
