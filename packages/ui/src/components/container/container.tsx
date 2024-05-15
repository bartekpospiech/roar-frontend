import { Container as ChakraContainer, ContainerProps as ChakraContainerProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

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
}: ContainerProps): JSX.Element => (
  <ChakraContainer my={spacing} maxW={maxW} {...ChakraContainerProps}>
    {children}
  </ChakraContainer>
)
