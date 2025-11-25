import { Button, TableHeaderProps as ChakraTableHeaderProps, Table } from '@chakra-ui/react'
import { ArrowUpDownIcon, AscendingIcon, DescendingIcon } from '@roar/icons'
import { flexRender, HeaderGroup, RowData } from '@tanstack/react-table'

type TableHeaderProps<TData> = {
  getHeaderGroups: () => HeaderGroup<TData>[]
} & ChakraTableHeaderProps

export const TableHeader = <TData extends RowData>({ getHeaderGroups }: TableHeaderProps<TData>) => (
  <Table.Header backgroundColor="blackAlpha.100" h="48px">
    {getHeaderGroups()?.map(headerGroup => (
      <Table.Row key={headerGroup.id}>
        {headerGroup.headers.map(header => (
          <Table.ColumnHeader
            key={header.id}
            textWrapMode="nowrap"
            colSpan={header.colSpan}
            borderBottomColor={header.column.getIsSorted() ? 'primary.light!important' : ''}
          >
            {header.isPlaceholder ? null : header.column.getCanSort() ? (
              <Button
                unstyled
                onClick={header.column.getToggleSortingHandler()}
                _hover={{ cursor: 'pointer' }}
                display="flex"
                justifyContent="space-between"
              >
                {flexRender(header.column.columnDef.header, header.getContext())}
                {!header.column.getIsSorted() && <ArrowUpDownIcon color="blackAlpha.600" ml={2} w={5} h={5} />}
                {{
                  asc: <AscendingIcon bgColor="brand.100" ml={2} borderRadius={5} />,
                  desc: <DescendingIcon bgColor="brand.100" ml={2} borderRadius={5} />,
                }[header.column.getIsSorted() as string] ?? null}
              </Button>
            ) : (
              flexRender(header.column.columnDef.header, header.getContext())
            )}
          </Table.ColumnHeader>
        ))}
      </Table.Row>
    ))}
  </Table.Header>
)
