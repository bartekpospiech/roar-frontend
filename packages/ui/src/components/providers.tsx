import { ChakraProvider } from '@chakra-ui/react'
import { theme } from '@roar/design-system'
import { RecoilRoot } from 'recoil'

export const Providers = ({ children }: { children: React.ReactNode }): JSX.Element => (
  <ChakraProvider
    theme={theme}
    toastOptions={{
      defaultOptions: { position: 'bottom-right', variant: 'left-accent', duration: 6000, isClosable: true },
    }}
  >
    <RecoilRoot>{children}</RecoilRoot>
  </ChakraProvider>
)
