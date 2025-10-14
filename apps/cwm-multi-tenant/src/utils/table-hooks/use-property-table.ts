import { useNavigate, useSearch } from '@tanstack/react-router'

import { PropertyListParams } from './property-list-params'

export const usePropertyTable = () => {
  const { page, pageSize, sortOrder, sortBy, ...searchData } = useSearch({ from: '/properties' })
  const navigate = useNavigate({ from: '/properties' })

  const setTableState = (state: Partial<PropertyListParams>) => {
    navigate({
      search: prev => ({ ...prev, ...state }),
    })
  }

  return { page, pageSize, sortOrder, sortBy, searchData, setTableState }
}
