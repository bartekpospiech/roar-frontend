import { ReactNode } from 'react'
import { chakra, BoxProps as ChakraBoxProps } from '@chakra-ui/react'

type BoxProps = { as?: HTMLElement; children: ReactNode } & ChakraBoxProps

export const Box = ({ children, as, ...ChakraBoxProps }: BoxProps) => (
  <chakra.div as={as} {...ChakraBoxProps}>
    {children}
  </chakra.div>
)
