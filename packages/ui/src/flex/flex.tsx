import { ReactNode } from 'react'
import {
  Flex as ChakraFlex,
  FlexProps as ChakraFlexProps,
} from '@chakra-ui/react'

type FlexProps = {
  children: ReactNode
  align?: 'center' | 'flex-start' | 'flex-end' | 'stretch' | 'baseline'
  justify?:
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'space-between'
    | 'space-around'
    | 'space-evenly'
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse'
  shrink?: boolean
  wrap?: 'wrap' | 'nowrap' | 'wrap-reverse'
} & ChakraFlexProps

export const Flex = ({
  align,
  justify,
  shrink,
  direction,
  wrap,
  children,
  ...ChakraFlexProps
}: FlexProps) => (
  <ChakraFlex
    align={align}
    justify={justify}
    shrink={shrink}
    direction={direction}
    wrap={wrap}
    {...ChakraFlexProps}
  >
    {children}
  </ChakraFlex>
)
