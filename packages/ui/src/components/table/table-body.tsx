import { TableBodyProps as ChakraTableBodyProps, Table } from '@chakra-ui/react'
import { useNavigate } from '@tanstack/react-router'
import { flexRender, RowData, RowModel } from '@tanstack/react-table'

type TableBodyProps<TData> = {
  path?: string
  isNavigate?: boolean
  getRowModel: () => RowModel<TData>
} & ChakraTableBodyProps

export const TableBody = <TData extends RowData & { uuid: string }>({
  getRowModel,
  isNavigate = false,
  path = '',
  ...ChakraTableBodyProps
}: TableBodyProps<TData>) => {
  const navigate = useNavigate()

  return (
    <Table.Body {...ChakraTableBodyProps}>
      {getRowModel().rows.map(row => {
        return (
          <Table.Row
            onClick={() => (isNavigate ? navigate(path + row.original.uuid.toString()) : {})}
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
                  color={isNavigate ? 'brand.600' : 'inherit'}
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
