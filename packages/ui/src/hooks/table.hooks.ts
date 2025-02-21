import { useControllableState } from '@chakra-ui/react'
import { SortingState } from '@tanstack/react-table'
import { useSearchParams } from 'react-router-dom'

type TableSortProps = {
  sorting: SortingState
}

export const useTableSort = ({ sorting }: TableSortProps) => {
  const [, setSearchParams] = useSearchParams()

  const createSortParams = () => {
    const sortParams = sorting.map(({ id, desc }) => {
      return {
        'sort-by': id.toUpperCase(),
        'sort-order': desc ? 'DESC' : 'ASC',
      }
    })

    return sortParams
  }

  const handleSearch = () => {
    setSearchParams(params => {
      const search = new URLSearchParams(params)
      search.delete('sort-by')
      search.delete('sort-order')
      createSortParams().forEach(sort => {
        search.append('sort-by', sort['sort-by'])
        search.append('sort-order', sort['sort-order'])
      })
      return search
    })
  }

  return { handleSearch }
}

export const useTablePagination = () => {
  const [page, setPage] = useControllableState<number>({
    defaultValue: 1,
  })
  const [limit, setLimit] = useControllableState<number>({
    defaultValue: 10,
  })

  const handleSetPage = (page: number) => {
    setPage(page)
  }

  const handleSetLimit = (limit: string | number) => {
    if (typeof limit === 'string') {
      setLimit(Number(limit))
    } else {
      setLimit(limit)
    }

    setPage(1)
  }

  return { limit, page, handleSetPage, handleSetLimit }
}
