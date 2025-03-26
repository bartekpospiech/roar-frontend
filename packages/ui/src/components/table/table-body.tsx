import { TableBodyProps as ChakraTableBodyProps, Tbody, Td, Tr } from '@chakra-ui/react'
import { flexRender, RowModel } from '@tanstack/react-table'
import { useNavigate } from 'react-router-dom'

type RowData = {
  uuid: string
}

type TableBodyProps = {
  isNavigate?: boolean
  getRowModel: () => RowModel<RowData>
} & ChakraTableBodyProps

export const TableBody = ({ getRowModel, isNavigate = false, ...ChakraTableBodyProps }: TableBodyProps) => {
  const navigate = useNavigate()

  return (
    <Tbody {...ChakraTableBodyProps}>
      {getRowModel().rows.map(row => {
        return (
          <Tr
            onClick={() => (isNavigate ? navigate(row?.original.uuid.toString()) : {})}
            key={row?.original.uuid}
            bg={row.getIsSelected() ? 'brand.200' : 'white'}
            _hover={{
              bg: row.getIsSelected() ? 'brand.200' : 'blackAlpha.100',
              cursor: isNavigate ? 'pointer' : 'default',
            }}
          >
            {row.getVisibleCells().map(cell => {
              return (
                <Td key={cell.id} w={cell.column.getSize()}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </Td>
              )
            })}
          </Tr>
        )
      })}
    </Tbody>
  )
}
