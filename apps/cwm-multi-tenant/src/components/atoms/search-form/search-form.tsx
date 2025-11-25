import { ArrowDownIcon, FilterIcon, SearchIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, CloseButton, Flex, Form, Input, InputGroup, Menu, Stack, Tag, Text, Wrap } from '@roar/ui'
import { TableSingleSearch } from '@roar/utils'
import { FormEvent, useRef, useState } from 'react'

type SearchFormProps = {
  optionsSchema: {
    id: string
    label: string
    value: string
    isHidden?: boolean
  }[]
  onFilterClick?: () => void
  onSearchChange: (search: TableSingleSearch[]) => void
  activeSearch: TableSingleSearch[]
  activeFiltersCount: number
}

export const SearchForm = ({
  optionsSchema,
  onFilterClick,
  onSearchChange,
  activeSearch,
  activeFiltersCount,
}: SearchFormProps) => {
  const { t } = useTranslation()
  const [searchValue, setSearchValue] = useState('')
  const [selectedOptionValue, setSelectedOptionValue] = useState(optionsSchema[0].value)
  const inputRef = useRef<HTMLInputElement>(null)

  const displayedOptions = optionsSchema
    .filter(({ isHidden }) => !isHidden)
    .map(option => ({
      ...option,
      isDisabled: activeSearch.some(({ key }) => key === option.value),
    }))

  const searchDisabled = displayedOptions.every(option => option.isDisabled)

  const handleClearAllSearch = () => onSearchChange([])
  const handleClearSingleSearch = (key: string) => onSearchChange(activeSearch.filter(single => single.key !== key))

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (searchValue.trim() !== '') {
      onSearchChange([...activeSearch, { key: selectedOptionValue, value: searchValue }])
      setSearchValue('')
    } else {
      inputRef.current?.focus()
    }
  }

  const getOptionLabel = (value: string) => optionsSchema.find(option => option.value === value)?.label

  return (
    <Box maxW="container.lg" w={{ base: '100%', lg: '75%', '2xl': '50%' }}>
      <Form onSubmit={handleSearch}>
        <Stack direction="row" mb={4} align="center" gap={4} position="relative" zIndex={1}>
          <InputGroup
            border="1px solid {colors.blackAlpha.500}"
            borderRadius="full"
            startAddonProps={{ unstyled: true, zIndex: 9 }}
            startAddon={
              <Menu
                onChange={setSelectedOptionValue}
                options={displayedOptions}
                value={selectedOptionValue}
                type="radio"
              >
                <Button variant="plain" borderLeftRadius="full" height="40px" px={8} bg="blackAlpha.100">
                  <Flex direction="row" justify="space-between" align="center">
                    <Text color="brand.600" textTransform="capitalize" fontSize="md">
                      {getOptionLabel(selectedOptionValue)}
                    </Text>
                    <ArrowDownIcon ml={2} mt={1} p={0.5} color="primary.light" />
                  </Flex>
                </Button>
              </Menu>
            }
            endElement={
              searchValue === '' ? (
                <SearchIcon color="blackAlpha.600" boxSize={6} />
              ) : (
                <CloseButton color="{colors.brand.800}" size="sm" onClick={() => setSearchValue('')} />
              )
            }
          >
            <Input
              ref={inputRef}
              _placeholder={{ fontSize: 'md' }}
              fontSize="md"
              bg="white"
              borderRightRadius="full"
              border="none"
              id="searchInput"
              placeholder={t('search_placeholder')}
              size="md"
              type="text"
              value={searchValue}
              onChange={e => setSearchValue(e.target.value)}
            />
          </InputGroup>
          <Button type="submit" fontWeight="normal" ml={3} h={10} px={10} disabled={searchDisabled}>
            {t('search')}
          </Button>
          <Button
            size="md"
            h={10}
            px={7}
            bg="{colors.blackAlpha.200}"
            color="{colors.brand.600}"
            border="1px solid {colors.blackAlpha.400}"
            _hover={{ bg: '{colors.blackAlpha.300}' }}
            onClick={onFilterClick}
          >
            <FilterIcon flexShrink={0} color="primary.light" fill="primary.light" />
            {t('filter')}
            {activeFiltersCount > 0 && (
              <Tag
                size="sm"
                borderRadius="full"
                ml="auto"
                fontWeight="700"
                bgColor="{colors.primary.light}"
                color="white"
                borderColor="{colors.primary.light}"
                boxShadow="none"
              >
                {activeFiltersCount}
              </Tag>
            )}
          </Button>
        </Stack>
      </Form>

      <Wrap mt={6} gap={2} align="center" position="relative" zIndex={1}>
        {activeSearch.length > 0 && <Text>{t('searches')}: </Text>}
        {activeSearch.map(({ key, value }) => (
          <Box key={key}>
            <Tag closable onClose={() => handleClearSingleSearch(key)}>
              {getOptionLabel(key)}: {value}
            </Tag>
          </Box>
        ))}
        {activeSearch.length > 0 && (
          <Button onClick={handleClearAllSearch} variant="link">
            <Text>{t('clear_all')}</Text>
          </Button>
        )}
      </Wrap>
    </Box>
  )
}
