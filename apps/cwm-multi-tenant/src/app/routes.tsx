import { Box, Flex, Providers } from '@roar/ui'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import ReactQueryProvider from './react-query-provider'
import { LandingPage, SystemSettings } from './views'

export const App = (): JSX.Element => (
  <Providers>
    <BrowserRouter>
      <ReactQueryProvider>
        <Flex>
          <Box h="screen" minW={60} w={60} bgColor="blackAlpha.800" />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/system-settings" element={<SystemSettings />} />
          </Routes>
        </Flex>
      </ReactQueryProvider>
    </BrowserRouter>
  </Providers>
)
