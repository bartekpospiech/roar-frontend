import { useLocation, useNavigate } from 'react-router-dom'

export const useTabsNavigation = ({ defaultValue }: { defaultValue: string }) => {
  const { hash } = useLocation()
  const navigate = useNavigate()

  const currentTab = hash !== '' ? hash.slice(1) : defaultValue
  const handleTabChange = ({ value }: { value: string }) => navigate({ hash: value })

  return { currentTab, handleTabChange }
}
