import { Table as ChakraTable, TableRootProps as ChakraTableProps, Skeleton, useDisclosure } from '@chakra-ui/react'
import { CustomizeIcon } from '@roar/icons'
import { ColumnDef, getCoreRowModel, RowData, SortingState, useReactTable } from '@tanstack/react-table'
import { useEffect, useState } from 'react'

import { useTableSort } from '../../hooks/table.hooks'
import { Box } from '../box/box'
import { Button } from '../button/button'
import { Drawer } from '../drawer/drawer'
import { Flex } from '../flex/flex'
import { Pagination } from '../pagination/pagination'
import { Stack } from '../stack/stack'

import { TableBody } from './table-body'
import { TableCustomize } from './table-customize'
import { TableHeader } from './table-header'

type TableProps<TData> = {
  data: TData[]
  columns: ColumnDef<TData>[]
  options?: {
    label: string
    value: string
  }[]
  defaultSortBy: string
  isMultiRowSelection?: boolean
  siblingCount?: number
  page: number
  pageSize: number
  count: number
  isLoading?: boolean
  isCustomize?: boolean
  isNavigate?: boolean
  customizeString?: string
  customizeHeader?: string
  onPageChange?: (details: { page: number; pageSize: number }) => void
  limit?: string
  setLimit?: (limit: string | number) => void
  selectRowText?: string
  path?: string
} & ChakraTableProps

export const Table = <TData extends RowData & { uuid: string }>({
  defaultSortBy,
  data,
  columns,
  page,
  pageSize,
  count,
  onPageChange,
  siblingCount,
  isLoading,
  isCustomize = true,
  isNavigate,
  customizeString = 'Customize',
  customizeHeader = 'Customize Table',
  isMultiRowSelection = true,
  limit,
  setLimit,
  selectRowText,
  path = '',
  ...ChakraTableProps
}: TableProps<TData>) => {
  const [rowSelection, setRowSelection] = useState({})
  const [sorting, setSorting] = useState<SortingState>([{ id: defaultSortBy, desc: true }])
  const [density, setDensity] = useState<'sm' | 'md' | 'lg'>('md')
  const [columnVisibility, setColumnVisibility] = useState(
    columns.reduce(
      (acc, column) => {
        acc[column.id as string] = column.id === 'uuid' ? false : true
        return acc
      },
      {} as Record<string, boolean>
    )
  )
  const { handleSearch } = useTableSort({ sorting })
  const { open, onOpen, onClose } = useDisclosure({
    defaultOpen: false,
  })

  const { getHeaderGroups, getRowModel, getAllLeafColumns } = useReactTable({
    data,
    columns,
    state: {
      rowSelection,
      sorting,
      columnVisibility,
    },
    enableRowSelection: true,
    enableMultiRowSelection: isMultiRowSelection,
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    debugTable: true,
    manualSorting: true,
    manualPagination: true,
    defaultColumn: {
      size: 4,
    },
  })

  useEffect(() => {
    handleSearch()
  }, [sorting])

  if (isLoading) {
    return (
      <Stack data-testid="table-loading">
        {Array.from({ length: Number(limit) }).map((_, index) => (
          <Flex key={index} justify="space-between" align="center">
            <Skeleton h={12} w="full" />
          </Flex>
        ))}
      </Stack>
    )
  }

  const paginationVisible = count > 10

  return (
    <>
      <Flex direction="column" gap={2} data-testid="table">
        {isCustomize && (
          <Button
            onClick={onOpen}
            alignSelf="flex-end"
            size="sm"
            variant="solid"
            bg="blackAlpha.200"
            color="brand.600"
            border="1px solid blackAlpha.400"
            _hover={{ bg: 'blackAlpha.300' }}
            data-testid="table-customize-button"
          >
            <CustomizeIcon flexShrink={0} fill="primary.light" color="transparent" />
            {customizeString}
          </Button>
        )}
        <Box shadow="md" border="1px solid" borderColor="blackAlpha.400" borderRadius={6} overflow="hidden">
          <ChakraTable.Root size={density} {...ChakraTableProps}>
            <TableHeader getHeaderGroups={getHeaderGroups} />
            <TableBody isNavigate={isNavigate} getRowModel={getRowModel} path={path} />
          </ChakraTable.Root>
          {paginationVisible && (
            <Pagination
              page={page}
              pageSize={pageSize}
              count={count}
              onPageChange={onPageChange}
              siblingCount={siblingCount}
              limit={limit}
              setLimit={setLimit}
              selectRowText={selectRowText}
            />
          )}
        </Box>
      </Flex>
      <Drawer
        header={customizeHeader}
        open={open}
        onClose={onClose}
        id="customize_table"
        data-testid="table-customize-drawer"
      >
        <TableCustomize density={density} setDensity={setDensity} tableColumns={getAllLeafColumns()} />
      </Drawer>
    </>
  )
}
