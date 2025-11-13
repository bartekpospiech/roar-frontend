import { getRouteApi } from '@tanstack/react-router'
import { useMemo } from 'react'

import { FileRoutesById } from '@/routeTree.gen'

type RouteIdWithTabs = FileRoutesById[
  | '/_app/cylinders/$uuid'
  | '/_app/keys/$uuid'
  | '/_app/properties/$uuid'
  | '/_app/keyholders/$uuid']['id']

export const useTabsNavigation = (routeId: RouteIdWithTabs, { defaultValue }: { defaultValue: string }) => {
  const { useSearch, useNavigate } = useMemo(() => getRouteApi(routeId), [routeId])
  const { tab } = useSearch()
  const navigate = useNavigate()

  const currentTab = tab ?? defaultValue
  const handleTabChange = ({ value }: { value: string }) => navigate({ search: { tab: value } })

  return { currentTab, handleTabChange }
}
