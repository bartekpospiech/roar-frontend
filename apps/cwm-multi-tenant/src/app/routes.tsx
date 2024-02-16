import { Box, Flex, Providers } from '@roar/ui'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { Layout } from '@/components'

import ReactQueryProvider from './react-query-provider'
import { AppRoute } from './routes/app-route'
import { LandingPage, SystemSettings } from './views'

export const App = (): JSX.Element => (
  <Providers>
    <BrowserRouter>
      <ReactQueryProvider>
        <Flex bgColor="blackAlpha.100">
          <Layout>
            <Routes>
              <Route path="*" element={<Box>ERORR 404 HANDLER</Box>} />
              <Route path={AppRoute.HOME} element={<LandingPage />} />
              <Route path={AppRoute.SYSTEM_SETTINGS} element={<SystemSettings />} />
            </Routes>
          </Layout>
        </Flex>
      </ReactQueryProvider>
    </BrowserRouter>
  </Providers>
)
