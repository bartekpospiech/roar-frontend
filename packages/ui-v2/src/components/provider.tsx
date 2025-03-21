import { ChakraProvider } from '@chakra-ui-v3/react'
import { system } from '@roar/design-system-v2'

import { Toaster } from './toast/toaster'

export const Provider = ({ children }: { children: React.ReactNode }): JSX.Element => (
  <ChakraProvider value={system}>
    {children}
    <Toaster />
  </ChakraProvider>
)
