import { fetchCylinder, fetchCylinderList } from '@roar/api'
import { useQuery } from '@tanstack/react-query'

import { useSearchForm } from '@/components'
import { cylindersState, tagsCylindersState } from '@/store'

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
  const { tags } = useSearchForm({ searchFormState: cylindersState, tagsState: tagsCylindersState })

  const { data, error, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchCylinderList({ limit, page, sortByFilter, sortOrderFilter, statusFilter, nameFilter: tags[0] }),
    queryKey: [queryKeys.CYLINDERS_LIST, [page, limit, sortByFilter, sortOrderFilter, statusFilter, tags[0]]],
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
