import { useLocation, useNavigate } from '@tanstack/react-router'

export const useTabsNavigation = ({ defaultValue }: { defaultValue: string }) => {
  const { search } = useLocation()
  const navigate = useNavigate()

  const currentTab = search ? new URLSearchParams(search).get('tab') || defaultValue : defaultValue
  const handleTabChange = ({ value }: { value: string }) => navigate({ search: 'tab=' + value })

  return { currentTab, handleTabChange }
}
