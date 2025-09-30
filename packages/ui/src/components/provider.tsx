import { ChakraProvider } from '@chakra-ui/react'
import { system } from '@roar/design-system'
import { Provider as JotaiProvider } from 'jotai'

import { Toaster } from './toast/toaster'

export const Provider = ({ children }: { children: React.ReactNode }): React.JSX.Element => (
  <ChakraProvider value={system}>
    <JotaiProvider>{children}</JotaiProvider>
    <Toaster />
  </ChakraProvider>
)
