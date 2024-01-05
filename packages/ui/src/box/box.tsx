import { ReactNode } from 'react'
import { Box as ChakraBox, BoxProps as ChakraBoxProps } from '@chakra-ui/react'

type BoxProps = { as?: HTMLElement; children?: ReactNode } & ChakraBoxProps

export const Box = ({ children, as, ...ChakraBoxProps }: BoxProps) => (
  <ChakraBox as={as} {...ChakraBoxProps}>
    {children}
  </ChakraBox>
)
