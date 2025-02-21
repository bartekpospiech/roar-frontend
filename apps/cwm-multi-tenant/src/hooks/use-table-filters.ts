import { useSearchParams } from 'react-router-dom'

export const useTableFilters = ({ type, status }: { type: string[]; status: string[] }) => {
  const [, setSearchParams] = useSearchParams()

  const createStatusParams = () => {
    const statusParams = status.map(status => {
      return {
        status,
      }
    })

    return statusParams
  }

  const createTypeParams = () => {
    const typeParams = type.map(type => {
      return {
        type,
      }
    })

    return typeParams
  }

  const handleSearch = () => {
    setSearchParams(params => {
      const search = new URLSearchParams(params)
      search.delete('status')
      search.delete('type')
      createStatusParams().forEach(status => {
        search.append('status', status.status)
      })
      createTypeParams().forEach(type => {
        search.append('type', type.type)
      })
      return search
    })
  }

  return { handleSearch }
}
