'use client'

import { ChakraProvider } from '@chakra-ui/react'
import { RecoilRoot } from 'recoil'
import { theme } from '@roar/design-system'

export const Providers = ({ children }: { children: React.ReactNode }): JSX.Element => (
  <ChakraProvider theme={theme}>
    <RecoilRoot>{children}</RecoilRoot>
  </ChakraProvider>
)
