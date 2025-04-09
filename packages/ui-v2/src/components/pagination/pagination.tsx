import { ButtonGroup, Pagination as ChakraPagination, Menu } from '@chakra-ui-v3/react'
import {
  ArrowDownIcon,
  ChevronLeftDoubleIcon,
  ChevronLeftIcon,
  ChevronRightDoubleIcon,
  ChevronRightIcon,
} from '@roar/icons'

import { Button } from '../button/button'
import { IconButton } from '../button/icon-button'
import { Flex } from '../flex/flex'
import { Text } from '../typography/text'

import { ButtonStyle } from './pagination.styles'

type TablePaginationProps = Omit<ChakraPagination.RootProps, 'children'> & {
  limit?: string
  setLimit?: (limit: string | number) => void
  page: number
  pageSize: number
  selectRowText?: string
}

export const Pagination = (props: TablePaginationProps) => {
  const { limit, setLimit, count = 0, page, pageSize, onPageChange, selectRowText = 'Rows per page: ' } = props
  const lastPage = Math.ceil(count / pageSize)
  return (
    <ChakraPagination.Root count={count} page={page} pageSize={pageSize} onPageChange={onPageChange}>
      <Flex align="center" justify="space-between" mx={3}>
        <Menu.Root closeOnSelect>
          <Flex justify="space-between" align="center" w={48}>
            <Text color="blackAlpha.700">{selectRowText}</Text>
            <Menu.Trigger
              color="blackAlpha.800"
              minW={16}
              border="solid 1px"
              borderColor="blackAlpha.600"
              borderRadius="md"
              py={1}
            >
              <Flex direction="row" justify="space-around" align="center">
                <Text>{limit}</Text>
                <ArrowDownIcon p={1} color="blackAlpha.600" ml={2} />
              </Flex>
            </Menu.Trigger>
          </Flex>
          <Menu.Positioner>
            <Menu.Content>
              <Menu.RadioItemGroup
                value={limit}
                onValueChange={e => setLimit?.(e.value)}
                border="none"
                boxShadow="none"
              >
                {showItemsNumber.map(({ id, label, value }) => (
                  <Menu.RadioItem key={id} value={value}>
                    {label}
                  </Menu.RadioItem>
                ))}
              </Menu.RadioItemGroup>
            </Menu.Content>
          </Menu.Positioner>
        </Menu.Root>
        <ButtonGroup variant="ghost">
          <ChakraPagination.Item asChild value={1} type="page">
            <IconButton
              variant="plain"
              size="md"
              rounded="full"
              icon={<ChevronLeftDoubleIcon />}
              aria-label="First Page"
            />
          </ChakraPagination.Item>
          <ChakraPagination.PrevTrigger asChild>
            <IconButton
              variant="plain"
              size="md"
              rounded="full"
              icon={<ChevronLeftIcon />}
              aria-label="Previous Page"
              mr={2}
            />
          </ChakraPagination.PrevTrigger>
          <ChakraPagination.Items
            render={page => (
              <Button
                variant={{ base: 'plain', _selected: 'outline' }}
                size="sm"
                minW={0}
                w="32px"
                h="32px"
                {...ButtonStyle}
              >
                {page.value}
              </Button>
            )}
          />
          <ChakraPagination.NextTrigger asChild>
            <IconButton
              variant="plain"
              size="md"
              rounded="full"
              icon={<ChevronRightIcon />}
              aria-label="Next Page"
              ml={2}
            />
          </ChakraPagination.NextTrigger>
          <ChakraPagination.Item asChild value={lastPage} type="page">
            <IconButton
              variant="plain"
              size="md"
              rounded="full"
              icon={<ChevronRightDoubleIcon />}
              aria-label="Last Page"
            />
          </ChakraPagination.Item>
        </ButtonGroup>
        <ChakraPagination.PageText format="long" alignItems="center" color="blackAlpha.700" mr={6} />
      </Flex>
    </ChakraPagination.Root>
  )
}

const showItemsNumber = [
  { label: '10', id: crypto.randomUUID(), value: '10' },
  { label: '30', id: crypto.randomUUID(), value: '30' },
  { label: '60', id: crypto.randomUUID(), value: '60' },
  { label: '100', id: crypto.randomUUID(), value: '100' },
]
