import { Box as ChakraBox, BoxProps as ChakraBoxProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

type BoxProps = { as?: HTMLElement; children?: ReactNode } & ChakraBoxProps

export const Box = ({ children, as, ...ChakraBoxProps }: BoxProps) => (
  <ChakraBox as={as} {...ChakraBoxProps}>
    {children}
  </ChakraBox>
)
