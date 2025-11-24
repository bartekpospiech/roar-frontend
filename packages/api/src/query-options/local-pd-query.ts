import { queryOptions } from '@tanstack/react-query'
import { fetchLocalPDBasicInfo } from '../repository'

export const localPDBasicInfoQuery = () =>
  queryOptions({
    queryFn: () => fetchLocalPDBasicInfo(),
    queryKey: ['local-pd', 'basic-info'],
  })
