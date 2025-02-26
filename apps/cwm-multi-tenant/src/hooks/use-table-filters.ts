import { useSearchParams } from 'react-router-dom'

export const useTableFilters = ({ type = [], status = [] }: { type?: string[]; status?: string[] }) => {
  const [, setSearchParams] = useSearchParams()

  const createStatusParams = () => status.map(status => ({ status }))

  const createTypeParams = () => type.map(type => ({ type }))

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
