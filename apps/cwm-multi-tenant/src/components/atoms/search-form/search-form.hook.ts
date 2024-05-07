import { useEffect, useState } from 'react'
import { RecoilState, useRecoilState } from 'recoil'

type useSearchFormProps = {
  options?: {
    label: string
    id: string
    value: string
  }[]
  searchFormState: RecoilState<string>
  tagsState: RecoilState<string[]>
}

export const useSearchForm = ({ options = [], searchFormState, tagsState }: useSearchFormProps) => {
  const [searchValue, setSearchValue] = useRecoilState<string>(searchFormState)
  const [tags, setTags] = useRecoilState(tagsState)
  const [selectedAttribute, setSelectedAttribute] = useState<string | string[]>('')

  useEffect(() => {
    if (options && options.length > 0) {
      setSelectedAttribute(options[0].label)
    }
  }, [options])

  const handleSearch = () => {
    if (searchValue.trim() !== '') {
      setTags([...tags, searchValue.trim()])
    }
  }

  const handleAttributeChange = (value: string | string[]) => {
    const selectedOption = options?.find(option => option.value === value)
    if (selectedOption) {
      setSelectedAttribute(selectedOption.label)
    }
  }

  const handleClearTag = (tag: string) => {
    const updatedTags = tags.filter(t => t !== tag)
    setTags(updatedTags)
    setSearchValue('')
  }

  const handleClearAllTags = () => {
    setTags([])
    setSearchValue('')
  }

  return {
    setSearchValue,
    searchValue,
    tags,
    selectedAttribute,
    handleSearch,
    handleAttributeChange,
    handleClearTag,
    handleClearAllTags,
  }
}
