import { Table as ChakraTable, TableRootProps as ChakraTableProps, useDisclosure } from '@chakra-ui/react'
import { CustomizeIcon } from '@roar/icons'
import { ColumnDef, getCoreRowModel, RowData, SortingState, Updater, useReactTable } from '@tanstack/react-table'
import { useState } from 'react'

import { Box } from '../box/box'
import { Button } from '../button/button'
import { Drawer } from '../drawer/drawer'
import { Flex } from '../flex/flex'
import { Pagination } from '../pagination/pagination'

import { TableBody } from './table-body'
import { TableCustomize } from './table-customize'
import { TableHeader } from './table-header'
import { TableSkeleton } from './table-skeleton'

declare module '@tanstack/react-table' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData extends RowData, TValue> {
    optional?: boolean
  }
}

type TableProps<TData> = {
  data: TData[]
  columns: ColumnDef<TData>[]
  options?: {
    label: string
    value: string
  }[]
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
  setLimit?: (limit: number) => void
  selectRowText?: string
  path?: string
  sorting?: SortingState
  onSortingChange?: (updaterOrValue: Updater<SortingState>) => void
  onRowClick?: (uuid: string) => void
} & ChakraTableProps

export const Table = <TData extends RowData & { uuid: string }>({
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
  sorting,
  onSortingChange,
  onRowClick,
  ...ChakraTableProps
}: TableProps<TData>) => {
  const [rowSelection, setRowSelection] = useState({})
  const [density, setDensity] = useState<'sm' | 'md' | 'lg'>('md')
  const [columnVisibility, setColumnVisibility] = useState(
    columns.reduce(
      (acc, column) => {
        acc[column.id as string] = column.id !== 'uuid' && !column.meta?.optional
        return acc
      },
      {} as Record<string, boolean>
    )
  )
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
    onSortingChange,
    getCoreRowModel: getCoreRowModel(),
    debugTable: true,
    manualSorting: true,
    manualPagination: true,
    sortDescFirst: true,
    enableSortingRemoval: true,
    defaultColumn: {
      size: 4,
    },
  })

  if (isLoading) {
    return <TableSkeleton limit={pageSize} customize={isCustomize} />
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
        <Box shadow="md" border="1px solid" borderColor="blackAlpha.400" borderRadius={6}>
          <Box overflow="auto">
            <ChakraTable.Root size={density} {...ChakraTableProps}>
              <TableHeader getHeaderGroups={getHeaderGroups} />
              <TableBody
                isNavigate={isNavigate}
                getRowModel={getRowModel}
                onRowClick={isNavigate ? onRowClick : () => {}}
              />
            </ChakraTable.Root>
          </Box>
          {paginationVisible && (
            <Pagination
              page={page}
              pageSize={pageSize}
              count={count}
              onPageChange={onPageChange}
              siblingCount={siblingCount}
              limit={limit}
              setLimit={limit => setLimit?.(typeof limit === 'string' ? parseInt(limit) : limit)}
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
