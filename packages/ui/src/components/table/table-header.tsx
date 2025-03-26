import { TableHeadProps, Th, Thead, Tr } from '@chakra-ui/react'
import { ArrowUpDownIcon, AscendingIcon, DescendingIcon } from '@roar/icons'
import { flexRender, HeaderGroup } from '@tanstack/react-table'

import { Box } from '../box/box'

type TableHeaderProps = {
  getHeaderGroups: () => HeaderGroup<unknown>[]
} & TableHeadProps

export const TableHeader = ({ getHeaderGroups }: TableHeaderProps) => (
  <Thead backgroundColor="blackAlpha.100" h="48px">
    {getHeaderGroups()?.map(headerGroup => (
      <Tr key={headerGroup.id}>
        {headerGroup.headers.map(header => (
          <Th
            key={header.id}
            w={header.column.getSize()}
            colSpan={header.colSpan}
            borderBottomColor={header.column.getIsSorted() ? 'primary.light!important' : ''}
          >
            {header.isPlaceholder ? null : header.column.getCanSort() ? (
              <Box
                _hover={{ cursor: 'pointer' }}
                {...{
                  onClick: header.column.getToggleSortingHandler(),
                }}
              >
                {flexRender(header.column.columnDef.header, header.getContext())}
                {!header.column.getIsSorted() && <ArrowUpDownIcon color="blackAlpha.600" ml={2} />}
                {{
                  asc: <AscendingIcon bgColor="brand.100" ml={2} borderRadius={5} />,
                  desc: <DescendingIcon bgColor="brand.100" ml={2} borderRadius={5} />,
                }[header.column.getIsSorted() as string] ?? null}
              </Box>
            ) : (
              flexRender(header.column.columnDef.header, header.getContext())
            )}
          </Th>
        ))}
      </Tr>
    ))}
  </Thead>
)
