import { ReactNode } from 'react'
import { VisuallyHidden as ChakraVisuallyHidden } from '@chakra-ui/react'

type VisuallyHiddenProps = {
  children: ReactNode
}

export const VisuallyHidden = ({ children }: VisuallyHiddenProps) => (
  <ChakraVisuallyHidden>{children}</ChakraVisuallyHidden>
)
