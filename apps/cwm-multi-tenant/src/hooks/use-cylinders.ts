import { fetchCylinder, fetchCylinderList } from '@roar/api'
import { transformArrayToObject } from '@roar/utils'
import { useQuery } from '@tanstack/react-query'
import { useRecoilValue } from 'recoil'

import { searchFormState } from '@/store'

import { queryKeys } from './keys.js'

export const useCylinders = ({
  limit,
  page,
  sortByFilter,
  sortOrderFilter,
  statusFilter,
}: {
  limit: number
  page: number
  sortByFilter: string
  sortOrderFilter: string
  statusFilter: string[]
}) => {
  const searchForm = useRecoilValue(searchFormState)

  const { data, error, isError, isSuccess, isPending } = useQuery({
    queryFn: () =>
      fetchCylinderList({
        limit,
        page,
        sortByFilter,
        sortOrderFilter,
        statusFilter,
        searchForm: transformArrayToObject(searchForm),
      }),
    queryKey: [queryKeys.CYLINDERS_LIST, [page, limit, sortByFilter, sortOrderFilter, statusFilter, searchForm]],
    enabled: !!page && !!limit && !!statusFilter && !!sortByFilter && !!sortOrderFilter,
  })

  const count = data?.headers['x-total-count'] ?? 0

  return { data, error, isError, isSuccess, isPending, count }
}

export const useSingleCylinder = ({ uuid }: { uuid: string }) => {
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchCylinder({ uuid }),
    queryKey: [queryKeys.CYLINDER, uuid],
  })

  return { data, error, status, isError, isSuccess, isPending }
}
