import { ArrowDownIcon, FilterIcon, SearchIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, CloseButton, Flex, Input, InputGroup, Menu, Stack, Tag, Text, Wrap } from '@roar/ui'
import { selectedAttributeLabel } from '@roar/utils'
import { useMemo } from 'react'

import { useSearchForm } from './search-form.hook.js'

type SearchFormProps = {
  isIcon?: boolean
  isDropdown?: boolean
  isFilter?: boolean
  options?: {
    label: string
    id: string
    value: string
    isDisabled?: boolean
  }[]
  titleMenuList?: string
  onFilterClick?: () => void
  onSearchChange: (search: { key: string; value: string }[]) => void
  activeSearch: { key: string; value: string }[]
}

export const SearchForm = ({
  isIcon,
  options = [],
  isFilter = false,
  isDropdown,
  onFilterClick,
  onSearchChange,
  activeSearch,
}: SearchFormProps) => {
  const { t } = useTranslation()
  const {
    searchValue,
    setSearchValue,
    selectedAttribute,
    handleSearch,
    handleSearchValue,
    handleAttributeChange,
    handleClearTag,
    handleClearAllTags,
  } = useSearchForm({ options, onSearchChange, activeSearch })

  const searchFormDisabled = useMemo(() => options.find(option => option.isDisabled === false), [options])

  return (
    <Box maxW="container.lg" w={{ base: '100%', lg: '75%', '2xl': '50%' }}>
      <Stack direction="row" mb={4} align="center" gap={4} position="relative" zIndex={1}>
        <InputGroup
          border="1px solid {colors.blackAlpha.500}"
          borderRadius="full"
          startAddonProps={{ unstyled: true, zIndex: 9 }}
          startAddon={
            isDropdown && (
              <Menu onChange={handleAttributeChange} options={options} value={selectedAttribute} type="radio">
                <Button variant="plain" borderLeftRadius="full" height="40px" px={8} bg="blackAlpha.100">
                  <Flex direction="row" justify="space-between" align="center">
                    <Text color="brand.600" textTransform="capitalize" fontSize="md">
                      {selectedAttributeLabel(selectedAttribute)}
                    </Text>
                    <ArrowDownIcon ml={2} mt={1} p={0.5} color="primary.light" />
                  </Flex>
                </Button>
              </Menu>
            )
          }
          endElement={
            isIcon && searchValue === '' ? (
              <SearchIcon color="blackAlpha.600" boxSize={6} />
            ) : (
              <CloseButton color="{colors.brand.800}" size="sm" onClick={() => setSearchValue('')} />
            )
          }
        >
          <Input
            _placeholder={{ fontSize: 'md' }}
            fontSize="md"
            bg="white"
            borderRightRadius="full"
            border="none"
            id="searchInput"
            placeholder="Search..."
            size="md"
            type="text"
            value={searchValue}
            onChange={handleSearchValue}
          />
        </InputGroup>
        <Button
          type="submit"
          fontWeight="normal"
          ml={3}
          onClick={handleSearch}
          h={10}
          px={10}
          disabled={!searchFormDisabled}
        >
          {t('search')}
        </Button>
        {isFilter && (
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
          </Button>
        )}
      </Stack>

      <Wrap mt={6} gap={2} align="center" position="relative" zIndex={1}>
        {activeSearch.length > 0 && <Text>{t('searches')}: </Text>}
        {activeSearch.map(t => (
          <Box key={t.key}>
            <Tag closable onClose={() => handleClearTag(t.key)}>
              {t.key}: {t.value}
            </Tag>
          </Box>
        ))}
        {activeSearch.length > 0 && (
          <Button onClick={handleClearAllTags} variant="link">
            <Text>{t('clear_all')}</Text>
          </Button>
        )}
      </Wrap>
    </Box>
  )
}
