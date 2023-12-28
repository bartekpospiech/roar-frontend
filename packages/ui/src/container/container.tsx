import { ReactNode } from 'react'
import {
  Container as ChakraContainer,
  ContainerProps as ChakraContainerProps,
} from '@chakra-ui/react'

type ContainerProps = {
  children: ReactNode
  maxW?: string
  spacing?: number
} & ChakraContainerProps

export const Container = ({
  children,
  maxW = 'container.xl',
  spacing = 20,
  ...ChakraContainerProps
}: ContainerProps) => (
  <ChakraContainer my={spacing} maxW={maxW} {...ChakraContainerProps}>
    {children}
  </ChakraContainer>
)
