import {
  Table as ChakraTable,
  TableProps as ChakraTableProps,
  Skeleton,
  useControllableState,
  useDisclosure,
} from '@chakra-ui/react'
import { CustomizeIcon } from '@roar/icons'
import { Button } from '@roar/ui-v2'
import { ColumnDef, getCoreRowModel, RowData, SortingState, useReactTable } from '@tanstack/react-table'
import { useEffect } from 'react'

import { useTableSort } from '../../hooks/table.hooks'
import { Box } from '../box/box'
import { Drawer } from '../drawer/drawer'
import { Flex } from '../flex/flex'
import { Stack } from '../stack/stack'

import { TableBody } from './table-body'
import { TableCustomize } from './table-customize'
import { TableHeader } from './table-header'
import { TablePagination } from './table-pagination'

type TableProps = {
  data: RowData[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<any, RowData>[]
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
  onChange?: (details: { page: number; pageSize: number }) => void
  limit?: string
  setLimit?: (limit: string | number) => void
} & ChakraTableProps

export const Table = ({
  defaultSortBy,
  data,
  columns,
  page,
  pageSize,
  count,
  onChange,
  siblingCount,
  isLoading,
  isCustomize,
  isNavigate,
  customizeString = 'Customize',
  customizeHeader = 'Customize Table',
  isMultiRowSelection = true,
  limit,
  setLimit,
  ...ChakraTableProps
}: TableProps) => {
  const [rowSelection, setRowSelection] = useControllableState({
    defaultValue: {},
  })
  const [sorting, setSorting] = useControllableState<SortingState>({
    defaultValue: [{ id: defaultSortBy, desc: true }],
  })
  const [density, setDensity] = useControllableState({
    defaultValue: 'md',
  })
  const [columnVisibility, setColumnVisibility] = useControllableState({
    defaultValue: {},
  })
  const { handleSearch } = useTableSort({ sorting })

  const { isOpen, onOpen, onClose } = useDisclosure()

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
      <Stack>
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
      <Flex direction="column" gap={2}>
        {isCustomize ?? (
          <Button
            onClick={onOpen}
            alignSelf="flex-end"
            size="sm"
            variant="solid"
            bg="{colors.blackAlpha.200}"
            color="{colors.brand.600}"
            border="1px solid {colors.blackAlpha.400}"
            _hover={{ bg: '{colors.blackAlpha.300}' }}
          >
            <CustomizeIcon flexShrink={0} fill="primary.light" color="transparent" />
            {customizeString}
          </Button>
        )}
        <Box shadow="md" border="1px solid" borderColor="blackAlpha.400" borderRadius={6} overflow="hidden">
          <ChakraTable size={density} {...ChakraTableProps}>
            <TableHeader getHeaderGroups={getHeaderGroups} />
            <TableBody isNavigate={isNavigate} getRowModel={getRowModel} />
          </ChakraTable>
          {paginationVisible && (
            <TablePagination
              page={page}
              pageSize={pageSize}
              count={count}
              onChange={onChange}
              siblingCount={siblingCount}
              limit={limit}
              setLimit={setLimit}
            />
          )}
        </Box>
      </Flex>
      <Drawer header={customizeHeader} isOpen={isOpen} onClose={onClose} id="customize_table">
        <TableCustomize density={density} setDensity={setDensity} tableColumns={getAllLeafColumns()} />
      </Drawer>
    </>
  )
}
