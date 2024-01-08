import { ReactNode } from 'react'
import { Center as ChakraCenter, CenterProps as ChakraCenterProps } from '@chakra-ui/react'

type CenterProps = {
  children: ReactNode
} & ChakraCenterProps

export const Center = ({ children, ...ChakraCenterProps }: CenterProps) => (
  <ChakraCenter {...ChakraCenterProps}>{children}</ChakraCenter>
)
