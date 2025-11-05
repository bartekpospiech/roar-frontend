import { fetchGlobalNotifications } from '@roar/api'
import { useSuspenseQuery } from '@tanstack/react-query'

import { queryKeys } from './keys'

export const useNotifications = () => {
  const { data, error, isLoading } = useSuspenseQuery({
    queryFn: fetchGlobalNotifications,
    queryKey: [queryKeys.NOTIFICATIONS],
  })
  if (error) {
    console.error('Error fetching notifications:', error)
  }

  return { data, error, isLoading }
}
