import { getRouteApi, useMatch } from '@tanstack/react-router'
import { useMemo } from 'react'
import z from 'zod'

export const useTabsNavigation = ({ defaultValue }: { defaultValue: string }) => {
  const { routeId } = useMatch({ strict: false })
  const { useSearch, useNavigate } = useMemo(() => getRouteApi(routeId), [routeId])
  const searchParams = useSearch()
  const navigate = useNavigate()

  const { tab } = z.object({ tab: z.string().optional() }).parse(searchParams)

  const currentTab = tab ?? defaultValue
  const handleTabChange = ({ value }: { value: string }) => navigate({ search: prev => ({ ...prev, tab: value }) })

  return { currentTab, handleTabChange }
}
