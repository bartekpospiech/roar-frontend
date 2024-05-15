import { Grid as ChakraGrid, GridProps as ChakraGridProps, ResponsiveValue } from '@chakra-ui/react'
import { ReactNode } from 'react'

type GridProps = {
  children: ReactNode
  templateColumns: ResponsiveValue<number | string>
  templateRows?: ResponsiveValue<number | string>
  templateAreas?: ResponsiveValue<number | string>
  rowGap?: number
  columnGap?: number
  gap?: number
} & ChakraGridProps

export const Grid = ({
  children,
  rowGap,
  columnGap,
  gap,
  templateColumns,
  templateRows,
  templateAreas,
  ...ChakraGridProps
}: GridProps): JSX.Element => (
  <ChakraGrid
    gap={gap}
    rowGap={rowGap}
    columnGap={columnGap}
    templateColumns={templateColumns}
    templateRows={templateRows}
    templateAreas={templateAreas}
    {...ChakraGridProps}
  >
    {children}
  </ChakraGrid>
)
