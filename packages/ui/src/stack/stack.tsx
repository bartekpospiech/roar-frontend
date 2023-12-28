import { ReactNode } from 'react'
import {
  Stack as ChakraStack,
  StackProps as ChakraStackProps,
  StackDirection,
} from '@chakra-ui/react'

export type StackProps = {
  children: ReactNode
  direction?: StackDirection
  spacing?: number
} & ChakraStackProps

export const Stack = ({
  direction,
  spacing,
  children,
  ...ChakraStackProps
}: StackProps) => (
  <ChakraStack spacing={spacing} direction={direction} {...ChakraStackProps}>
    {children}
  </ChakraStack>
)
