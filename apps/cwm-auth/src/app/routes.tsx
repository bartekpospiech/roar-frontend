import { Box, Flex, Image, Providers, Show } from '@roar/ui'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { Footer, Header } from '@/components'

import ReactQueryProvider from './react-query-provider'
import { Login } from './views/login'

export const App = (): JSX.Element => (
  <Providers>
    <BrowserRouter>
      <ReactQueryProvider>
        <Box
          h="screen"
          bgImage="url('/assets/login.webp')"
          bgPosition="center"
          bgRepeat="no-repeat"
          bgColor="brand.800"
          bgSize="cover"
        >
          <Flex w={['full', '2xl', '2xl', '2xl', '2xl', '3xl']} h="full" p={4} direction="column" bgColor="white">
            <Header />
            <Routes>
              <Route path="/" element={<Login />} />
            </Routes>
            <Footer />
          </Flex>
          <Image src="/assets/logo-full.webp" alt="Assa Abloy" position="absolute" h={6} bottom={6} right={6} />
        </Box>
      </ReactQueryProvider>
      <Show above="md">
        <Image src="/assets/logo-full.webp" alt="Assa Abloy" position="absolute" h={6} bottom={6} right={6} />
      </Show>
    </BrowserRouter>
  </Providers>
)
