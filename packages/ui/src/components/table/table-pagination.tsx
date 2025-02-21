import {
  Pagination,
  PaginationEllipsis,
  PaginationNextPageTrigger,
  PaginationPageTrigger,
  PaginationPrevPageTrigger,
  PaginationProps,
} from '@ark-ui/react'
import { List, ListItem } from '@chakra-ui/react'
import {
  ArrowDownIcon,
  ChevronLeftDoubleIcon,
  ChevronLeftIcon,
  ChevronRightDoubleIcon,
  ChevronRightIcon,
} from '@roar/icons'
import { Button, IconButton } from '@roar/ui-v2'

import { Box } from '../box/box'
import { Center } from '../center/center'
import { Flex } from '../flex/flex'
import { Menu } from '../menu/menu'
import { Text } from '../text/text'

type TablePaginationProps = Omit<PaginationProps, 'children'> & {
  limit?: string
  setLimit?: (limit: string | number) => void
  page?: number
  pageSize?: number
}

const ButtonStyle = {
  color: '{colors.blackAlpha.800}',
  fontWeight: 'medium',
  rounded: 'full',
  _selected: {
    bgColor: '{colors.brand.400}',
    color: '{colors.blackAlpha.800}',
    fontWeight: '600',
  },
}

export const TablePagination = (props: TablePaginationProps) => {
  const { limit, setLimit, count, page, pageSize, onChange } = props

  return (
    <Pagination count={count} page={page} pageSize={pageSize} onChange={onChange} asChild>
      {({ pages, page }) => (
        <Flex align="center" justify="space-between" w="full" m={3}>
          <Menu
            value={limit}
            options={showItemsNumber}
            type="radio"
            onChange={setLimit as (limit: string | string[]) => void}
            closeOnSelect
          >
            <Flex justify="space-between" align="center" w={48}>
              <Text color="blackAlpha.700">Rows per page:</Text>
              <Box
                color="blackAlpha.800"
                minW={16}
                border="solid 1px"
                borderColor="blackAlpha.600"
                borderRadius="md"
                py={1}
              >
                <Flex direction="row" justify="space-around" align="center">
                  <Text>{limit}</Text>
                  <ArrowDownIcon p={0.5} color="blackAlpha.600" />
                </Flex>
              </Box>
            </Flex>
          </Menu>
          <List display="flex" justifyContent="space-between" alignItems="center">
            <ListItem>
              <PaginationPageTrigger asChild value={1} type="page">
                <IconButton
                  variant="plain"
                  size="md"
                  rounded="full"
                  icon={<ChevronLeftDoubleIcon />}
                  aria-label="First Page"
                />
              </PaginationPageTrigger>
            </ListItem>

            <ListItem>
              <PaginationPrevPageTrigger asChild>
                <IconButton
                  variant="plain"
                  size="md"
                  rounded="full"
                  icon={<ChevronLeftIcon />}
                  aria-label="Previous Page"
                  mr={2}
                />
              </PaginationPrevPageTrigger>
            </ListItem>

            <List display={{ base: 'none', md: 'flex' }} alignItems="center" gap={1}>
              {pages.map((page, index) =>
                page.type === 'page' ? (
                  <ListItem key={index}>
                    <PaginationPageTrigger asChild {...page}>
                      <Button variant="plain" size="sm" minW={0} w="32px" h="32px" {...ButtonStyle}>
                        {page.value}
                      </Button>
                    </PaginationPageTrigger>
                  </ListItem>
                ) : (
                  <ListItem key={index} alignItems="center" display="flex">
                    <PaginationEllipsis index={index} asChild>
                      <Button variant="ghost" size="md" pointerEvents="none" color="{colors.blackAlpha.800}">
                        &#8230;
                      </Button>
                    </PaginationEllipsis>
                  </ListItem>
                )
              )}
            </List>

            <ListItem as={Center} display={{ md: 'none' }}>
              <Text fontWeight="medium" color="fg.emphasized">
                Page {page} of {pages.length + 1}
              </Text>
            </ListItem>

            <ListItem>
              <PaginationNextPageTrigger asChild>
                <IconButton
                  variant="plain"
                  size="md"
                  rounded="full"
                  icon={<ChevronRightIcon />}
                  aria-label="Next Page"
                  ml={2}
                />
              </PaginationNextPageTrigger>
            </ListItem>

            <ListItem>
              <PaginationPageTrigger
                asChild
                value={props.pageSize ? Math.round((props.count / props.pageSize) * page) : 0}
                type="page"
              >
                <IconButton
                  variant="plain"
                  size="md"
                  rounded="full"
                  icon={<ChevronRightDoubleIcon />}
                  aria-label="Last Page"
                />
              </PaginationPageTrigger>
            </ListItem>
          </List>

          {pageSize && (
            <Flex alignItems="center" mr={6}>
              <Text color="blackAlpha.700">
                {page === 1 ? 1 : pageSize * (page - 1) + 1} - {pageSize * page > count ? count : pageSize * page} of{' '}
                {count}
              </Text>
              <Text ml={1} color="blackAlpha.700">
                Items
              </Text>
            </Flex>
          )}
        </Flex>
      )}
    </Pagination>
  )
}

const showItemsNumber = [
  { label: '10', id: crypto.randomUUID(), value: '10' },
  { label: '30', id: crypto.randomUUID(), value: '30' },
  { label: '60', id: crypto.randomUUID(), value: '60' },
  { label: '100', id: crypto.randomUUID(), value: '100' },
]
