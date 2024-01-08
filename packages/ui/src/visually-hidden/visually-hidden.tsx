import { VisuallyHidden as ChakraVisuallyHidden } from '@chakra-ui/react'
import { ReactNode } from 'react'

type VisuallyHiddenProps = {
  children: ReactNode
}

export const VisuallyHidden = ({ children }: VisuallyHiddenProps) => (
  <ChakraVisuallyHidden>{children}</ChakraVisuallyHidden>
)
