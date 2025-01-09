import { fetchCylinder, fetchCylinderList } from '@roar/api'
import { useQuery } from '@tanstack/react-query'

import { queryKeys } from './keys.js'

export const useCylinders = ({
  limit,
  page,
  status,
  searchValue,
}: {
  limit: number
  page: number
  status: string[]
  searchValue: string
}) => {
  const { data, error, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchCylinderList({ limit, page, status, searchValue }),
    queryKey: [queryKeys.CYLINDERS_LIST, [page, limit, status, searchValue]],
    enabled: !!page && !!limit && !!status,
  })

  return { data, error, status, isError, isSuccess, isPending }
}

export const useSingleCylinder = ({ uuid }: { uuid: string }) => {
  const { data, error, status, isError, isSuccess, isPending } = useQuery({
    queryFn: () => fetchCylinder({ uuid }),
    queryKey: [queryKeys.CYLINDER, uuid],
  })

  return { data, error, status, isError, isSuccess, isPending }
}
