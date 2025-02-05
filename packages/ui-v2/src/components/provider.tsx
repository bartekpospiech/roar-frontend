import { ChakraProvider } from '@chakra-ui-v3/react'
import { system } from '@roar/design-system-v2'

export const Provider = ({ children }: { children: React.ReactNode }): JSX.Element => (
  <ChakraProvider value={system}>{children}</ChakraProvider>
)
