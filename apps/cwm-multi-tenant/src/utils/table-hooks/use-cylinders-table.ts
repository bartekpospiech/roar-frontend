import { useNavigate, useSearch } from '@tanstack/react-router'

import { CylinderListParams } from './cylinder-list-params'

export const useCylinderTable = () => {
  const { page, pageSize, sortOrder, sortBy, ...searchData } = useSearch({ from: '/cylinders' })
  const navigate = useNavigate({ from: '/cylinders' })

  const setTableState = (state: Partial<CylinderListParams>) => {
    navigate({
      search: prev => ({ ...prev, ...state }),
    })
  }

  return { page, pageSize, sortOrder, sortBy, searchData, setTableState }
}
