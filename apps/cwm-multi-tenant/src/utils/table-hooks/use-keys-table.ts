import { useNavigate, useSearch } from '@tanstack/react-router'

import { KeyListParams } from './key-list-params'

export const useKeysTable = () => {
  const { page, pageSize, sortOrder, sortBy, ...searchData } = useSearch({ from: '/keys' })
  const navigate = useNavigate({ from: '/keys' })

  const setTableState = (state: Partial<KeyListParams>) => {
    navigate({
      search: prev => ({ ...prev, ...state }),
    })
  }

  return { page, pageSize, sortOrder, sortBy, searchData, setTableState }
}
