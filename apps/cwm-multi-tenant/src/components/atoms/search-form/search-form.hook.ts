import { useTranslation } from '@roar/locales'
import { useLocation } from '@tanstack/react-router'
import { ChangeEvent, useEffect, useState } from 'react'

type useSearchFormProps = {
  onSearchChange: (search: { key: string; value: string }[]) => void
  activeSearch: { key: string; value: string }[]
  options?: {
    label: string
    id: string
    value: string
    isDisabled?: boolean
  }[]
}

export const useSearchForm = ({ options = [], onSearchChange, activeSearch }: useSearchFormProps) => {
  const { pathname } = useLocation()
  const { t } = useTranslation()

  const [searchValue, setSearchValue] = useState<string>('')
  const [selectedAttribute, setSelectedAttribute] = useState<string>('')

  useEffect(() => {
    if (options && options.length > 0) {
      setSelectedAttribute(options.find(option => option.isDisabled === false)?.value || t('all_selected'))
    }
  }, [options])

  useEffect(() => {
    if (activeSearch.length > 0) {
      onSearchChange([])
    }
  }, [pathname])

  const handleSearch = () => {
    if (searchValue.trim() !== '') {
      onSearchChange([...activeSearch, { key: selectedAttribute.toUpperCase(), value: searchValue }])
    }
    setSearchValue('')
  }

  const handleAttributeChange = (value: string) => {
    setSelectedAttribute(value.toLocaleString().toLowerCase() as string)
  }

  const handleSearchValue = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value)
  }

  const handleClearTag = (key: string) => {
    const updatedSearchForm = activeSearch.filter(t => t.key !== key)
    onSearchChange(updatedSearchForm)
    setSearchValue('')
  }

  const handleClearAllTags = () => {
    onSearchChange([])
    setSearchValue('')
  }

  return {
    setSearchValue,
    searchValue,
    activeSearch,
    selectedAttribute,
    handleSearch,
    handleSearchValue,
    handleAttributeChange,
    handleClearTag,
    handleClearAllTags,
  }
}
