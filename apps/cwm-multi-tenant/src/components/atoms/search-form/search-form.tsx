import { ArrowDownIcon, FilterIcon, SearchIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import {
  Box,
  Button,
  CloseButton,
  Flex,
  Input,
  InputGroup,
  InputLeftAddon,
  InputRightElement,
  Menu,
  Stack,
  Tag,
  Text,
  Wrap,
  WrapItem,
} from '@roar/ui'
import { RecoilState } from 'recoil'

import { useSearchForm } from './search-form.hook'

type SearchFormProps = {
  isIcon?: boolean
  isDropdown?: boolean
  isFilter?: boolean
  optionsFilter?: {
    label: string
    id: string
    value: string
  }[]
  options?: {
    label: string
    id: string
    value: string
  }[]
  searchFormState: RecoilState<string>
  tagsState: RecoilState<string[]>
  titleMenuList?: string
  onFilterClick?: () => void
}

export const SearchForm = ({
  isIcon,
  options = [],
  isFilter = false,
  isDropdown,
  searchFormState,
  tagsState,
  titleMenuList,
  onFilterClick,
}: SearchFormProps) => {
  const { t } = useTranslation(['translation', 'keys'])
  const {
    searchValue,
    setSearchValue,
    tags,
    selectedAttribute,
    handleSearch,
    handleAttributeChange,
    handleClearTag,
    handleClearAllTags,
  } = useSearchForm({ options, searchFormState, tagsState })

  return (
    <Box>
      <Stack direction="row" mb={4} align="center" spacing={4}>
        <InputGroup>
          {isDropdown && (
            <InputLeftAddon
              borderTopLeftRadius="50px"
              borderBottomLeftRadius="50px"
              borderWidth="1px"
              height="40px"
              justifyContent={'center'}
            >
              <Menu
                onChange={handleAttributeChange}
                options={options}
                title={titleMenuList}
                translationNamespace="keys"
              >
                <Flex direction="row" justify="space-between" align="center" py={2}>
                  <Text color="brand.600">{t(selectedAttribute, { ns: 'keys' })}</Text>
                  <ArrowDownIcon ml={2} mt={1} p={0.5} color="primary.light" />
                </Flex>
              </Menu>
            </InputLeftAddon>
          )}
          <Input
            bg="white"
            borderRightRadius="50px"
            borderWidth="1px"
            id="searchInput"
            placeholder="Search..."
            size={'md'}
            type="text"
            value={searchValue}
            onChange={e => setSearchValue(e.target.value)}
          />
          <InputRightElement h={10} position="absolute" pointerEvents="all" pr={0} justifyContent={'center'}>
            {isIcon && searchValue === '' ? (
              <SearchIcon color="blackAlpha.600" boxSize={6} />
            ) : (
              <CloseButton color="brand.800" onClick={() => setSearchValue('')} />
            )}
          </InputRightElement>
        </InputGroup>
        <Button type="submit" fontWeight="normal" ml={3} onClick={handleSearch} h={10} px={10}>
          {t('search', { ns: 'translation' })}
        </Button>
        {isFilter && (
          <Button
            size="md"
            h={10}
            px={10}
            bg="blackAlpha.200"
            color="brand.600"
            border="1px solid"
            fontWeight="normal"
            borderColor="blackAlpha.400"
            _hover={{ bg: 'blackAlpha.300' }}
            onClick={onFilterClick}
          >
            <FilterIcon mr={2} color="primary.light" fill="primary.light" />
            {t('filter', { ns: 'keys' })}
          </Button>
        )}
      </Stack>

      <Wrap mt={6} spacing={2} align="center">
        {tags.length > 0 && <Text>{t('searches', { ns: 'translation' })}: </Text>}
        {tags.map(tag => (
          <WrapItem key={tag}>
            <Tag label={tag} isClosable onClose={() => handleClearTag(tag)}></Tag>
          </WrapItem>
        ))}
        {tags.length > 0 && (
          <Button onClick={handleClearAllTags} variant="link" position="static">
            {t('clear_all', { ns: 'translation' })}
          </Button>
        )}
      </Wrap>
    </Box>
  )
}
