import { fetchProperty, fetchPropertyList } from '@roar/api'
import { useQuery } from '@tanstack/react-query'

import { useSearchForm } from '@/components'
import { propertiesState, tagsPropertiesState } from '@/store'

import { queryKeys } from './keys'

export const useProperty = ({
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
  const { tags } = useSearchForm({ searchFormState: propertiesState, tagsState: tagsPropertiesState })
  const { data, error, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchPropertyList({ limit, page, sortByFilter, sortOrderFilter, statusFilter, nameFilter: tags[0] }),
    queryKey: [queryKeys.PROPERTY_LIST, [page, limit, sortByFilter, sortOrderFilter, statusFilter, tags[0]]],
    enabled: !!page && !!limit && !!sortByFilter && !!sortOrderFilter && !!statusFilter,
  })

  const count = data?.headers['x-total-count'] ?? 0

  return { data, error, status, isError, isSuccess, isPending, count }
}

export const useSingleProperty = ({ uuid }: { uuid: string }) => {
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchProperty({ uuid }),
    queryKey: [queryKeys.PROPERTY, uuid],
  })

  return { data, error, status, isError, isSuccess, isPending }
}
