import { queryOptions } from '@tanstack/react-query'
import { fetchKeyholder } from '../repository'

export const singleKeyholderQuery = (uuid: string) =>
  queryOptions({
    queryFn: () => fetchKeyholder({ uuid }),
    queryKey: ['keyholder', uuid],
  })
