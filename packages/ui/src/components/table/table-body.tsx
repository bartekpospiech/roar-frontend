import { TableBodyProps as ChakraTableBodyProps, Table } from '@chakra-ui/react'
import { flexRender, RowData, RowModel } from '@tanstack/react-table'

type TableBodyProps<TData> = {
  isNavigate?: boolean
  onRowClick?: (uuid: string) => void
  getRowModel: () => RowModel<TData>
} & ChakraTableBodyProps

export const TableBody = <TData extends RowData & { uuid: string }>({
  onRowClick,
  getRowModel,
  isNavigate = false,
  ...ChakraTableBodyProps
}: TableBodyProps<TData>) => {
  return (
    <Table.Body {...ChakraTableBodyProps}>
      {getRowModel().rows.map(row => {
        return (
          <Table.Row
            tabIndex={0}
            role="button"
            onClick={() => onRowClick?.(row.original.uuid.toString())}
            onKeyDown={e => e.key === 'Enter' && onRowClick?.(row.original.uuid.toString())}
            key={row.original.uuid}
            data-testid={`row-${row.original.uuid}`}
            bg={row.getIsSelected() ? 'brand.200' : 'white'}
            _hover={{
              bg: row.getIsSelected() ? 'brand.200' : 'blackAlpha.100',
              cursor: isNavigate ? 'pointer' : 'default',
            }}
          >
            {row.getVisibleCells().map(cell => {
              return (
                <Table.Cell
                  key={cell.id}
                  maxWidth="250px"
                  overflow="hidden"
                  textOverflow="ellipsis"
                  whiteSpace="nowrap"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </Table.Cell>
              )
            })}
          </Table.Row>
        )
      })}
    </Table.Body>
  )
}
