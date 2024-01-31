import { Box, Flex, Providers } from '@roar/ui'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { Footer, Header } from '../components'

import ReactQueryProvider from './react-query-provider'
import { Login } from './views/login'

export const App = (): JSX.Element => {
  return (
    <Providers>
      <BrowserRouter>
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
            <ReactQueryProvider>
              <Routes>
                <Route path="/" Component={Login} />
              </Routes>
            </ReactQueryProvider>
            <Footer />
          </Flex>
        </Box>
      </BrowserRouter>
    </Providers>
  )
}
