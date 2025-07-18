import { ChakraProvider } from '@chakra-ui/react'
import { system } from '@roar/design-system'
import { RecoilRoot } from 'recoil'

import { Toaster } from './toast/toaster'

export const Provider = ({ children }: { children: React.ReactNode }): JSX.Element => (
  <ChakraProvider value={system}>
    <RecoilRoot>{children}</RecoilRoot>
    <Toaster />
  </ChakraProvider>
)
