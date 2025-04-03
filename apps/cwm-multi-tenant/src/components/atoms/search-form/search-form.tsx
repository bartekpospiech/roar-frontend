import { ArrowDownIcon, FilterIcon, SearchIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import {
  Box,
  Flex,
  Input,
  InputGroup,
  InputLeftAddon,
  InputRightElement,
  Menu,
  Stack,
  Text,
  Wrap,
  WrapItem,
} from '@roar/ui'
import { Button, CloseButton, Tag } from '@roar/ui-v2'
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
}

export const SearchForm = ({
  isIcon,
  options = [],
  isFilter = false,
  isDropdown,
  titleMenuList,
  onFilterClick,
}: SearchFormProps) => {
  const { t } = useTranslation()
  const {
    searchValue,
    setSearchValue,
    searchForm,
    selectedAttribute,
    handleSearch,
    handleSearchValue,
    handleAttributeChange,
    handleClearTag,
    handleClearAllTags,
  } = useSearchForm({ options })

  const searchFormDisabled = useMemo(() => options.find(option => option.isDisabled === false), [options])

  return (
    <Box maxW="container.lg" w={{ base: '100%', lg: '75%', '2xl': '50%' }}>
      <Stack direction="row" mb={4} align="center" spacing={4} position="relative" zIndex={1}>
        <InputGroup>
          {isDropdown && (
            <InputLeftAddon
              borderTopLeftRadius="50px"
              borderBottomLeftRadius="50px"
              borderWidth="1px"
              height="40px"
              justifyContent={'center'}
              zIndex={9}
            >
              <Menu
                onChange={handleAttributeChange}
                options={options}
                title={titleMenuList}
                translationNamespace="keys"
                value={selectedAttribute}
                isLazy
                lazyBehavior="unmount"
                closeOnSelect
              >
                <Flex direction="row" justify="space-between" align="center" py={2}>
                  <Text color="brand.600" textTransform="capitalize" fontSize="md">
                    {selectedAttributeLabel(selectedAttribute)}
                  </Text>
                  <ArrowDownIcon ml={2} mt={1} p={0.5} color="primary.light" />
                </Flex>
              </Menu>
            </InputLeftAddon>
          )}
          <Input
            bg="white"
            borderRightRadius="full"
            borderWidth="1px"
            id="searchInput"
            placeholder="Search..."
            size={'md'}
            type="text"
            value={searchValue}
            onChange={handleSearchValue}
          />
          <InputRightElement h={10} position="absolute" pointerEvents="all" pr={0} justifyContent={'center'}>
            {isIcon && searchValue === '' ? (
              <SearchIcon color="blackAlpha.600" boxSize={6} />
            ) : (
              <CloseButton color="{colors.brand.800}" size="sm" onClick={() => setSearchValue('')} />
            )}
          </InputRightElement>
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

      <Wrap mt={6} spacing={2} align="center" position="relative" zIndex={1}>
        {searchForm.length > 0 && <Text>{t('searches')}: </Text>}
        {searchForm.map(tag => (
          <WrapItem key={tag}>
            <Tag closable onClose={() => handleClearTag(tag)}>
              {tag}
            </Tag>
          </WrapItem>
        ))}
        {searchForm.length > 0 && (
          <Button onClick={handleClearAllTags} variant="link">
            <Text>{t('clear_all')}</Text>
          </Button>
        )}
      </Wrap>
    </Box>
  )
}
