import { fetchKeyholder } from '@roar/api'
import { useQuery } from '@tanstack/react-query'
import { useSetAtom } from 'jotai'

import { singleKeyholder } from '@/store/keyholder.store'

import { queryKeys } from './keys'

export const useSingleKeyholder = ({
  uuid,
  refetchOnWindowFocus = true,
}: {
  uuid: string
  refetchOnWindowFocus?: boolean
}) => {
  const setSingleKeyholder = useSetAtom(singleKeyholder)
  const { data, error, status, isError, isSuccess, isPending, refetch } = useQuery({
    queryFn: () => fetchKeyholder({ uuid }),
    queryKey: [queryKeys.KEYHOLDER, uuid],
    refetchOnWindowFocus,
    enabled: !!uuid,
  })

  if (data && isSuccess) {
    setSingleKeyholder(data)
  }

  const etag = data?.headers.etag

  return { data, error, status, isError, isSuccess, isPending, etag, refetch }
}
