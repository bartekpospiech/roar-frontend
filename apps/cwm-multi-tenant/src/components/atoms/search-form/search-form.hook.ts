import { useTranslation } from '@roar/locales'
import { useControllableState } from '@roar/ui'
import { ChangeEvent, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useRecoilState } from 'recoil'

import { searchFormState } from '@/store'

type useSearchFormProps = {
  options?: {
    label: string
    id: string
    value: string
    isDisabled?: boolean
  }[]
}

export const useSearchForm = ({ options = [] }: useSearchFormProps) => {
  const { pathname } = useLocation()
  const { t } = useTranslation()

  const [searchValue, setSearchValue] = useControllableState<string>({
    defaultValue: '',
  })
  const [selectedAttribute, setSelectedAttribute] = useControllableState<string>({
    defaultValue: '',
  })
  const [searchForm, setSearchForm] = useRecoilState(searchFormState)

  useEffect(() => {
    if (options && options.length > 0) {
      setSelectedAttribute(options.find(option => option.isDisabled === false)?.value || t('all_selected'))
    }
  }, [options])

  useEffect(() => {
    if (searchForm.length > 0) {
      setSearchForm([])
    }
  }, [pathname])

  const handleSearch = () => {
    if (searchValue.trim() !== '') {
      setSearchForm([...searchForm, `${selectedAttribute.toLocaleLowerCase()}:${searchValue}`])
    }
    setSearchValue('')
  }

  const handleAttributeChange = (value: string | string[]) => {
    setSelectedAttribute(value.toLocaleString().toLowerCase() as string)
  }

  const handleSearchValue = (event: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(event.target.value)
  }

  const handleClearTag = (tag: string) => {
    const updatedSearchForm = searchForm.filter(t => t !== tag)
    setSearchForm(updatedSearchForm)
    setSearchValue('')
  }

  const handleClearAllTags = () => {
    setSearchForm([])
    setSearchValue('')
  }

  return {
    setSearchValue,
    searchValue,
    searchForm,
    selectedAttribute,
    handleSearch,
    handleSearchValue,
    handleAttributeChange,
    handleClearTag,
    handleClearAllTags,
  }
}
