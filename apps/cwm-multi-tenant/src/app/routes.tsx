import { Box, Flex, Providers } from '@roar/ui'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import ReactQueryProvider from './react-query-provider'
import { LandingPage, SystemSettings } from './views'

export const App = (): JSX.Element => (
  <Providers>
    <BrowserRouter>
      <ReactQueryProvider>
        <Flex bgColor="blackAlpha.100">
          <Box h="screen" minW={{ base: 24, md: 60 }} w={{ base: 24, md: 60 }} bgColor="blackAlpha.800" />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/system-settings" element={<SystemSettings />} />
          </Routes>
        </Flex>
      </ReactQueryProvider>
    </BrowserRouter>
  </Providers>
)
