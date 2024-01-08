import { ReactNode } from 'react'
import {
  AbsoluteCenter as ChakraAbsoluteCenter,
  AbsoluteCenterProps as ChakraAbsoluteCenterProps,
} from '@chakra-ui/react'

type AbsoluteCenterProps = {
  children: ReactNode
} & ChakraAbsoluteCenterProps

export const AbsoluteCenter = ({ children, ...ChakraCenterProps }: AbsoluteCenterProps) => (
  <ChakraAbsoluteCenter {...ChakraCenterProps}>{children}</ChakraAbsoluteCenter>
)
