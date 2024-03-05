import { Flex, Providers, Spinner } from '@roar/ui'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { Layout } from '@/components'

import ReactQueryProvider from './react-query-provider'
import { AppRoute } from './routes/app-route'

const LandingPage = lazy(() => import('./views/landing-page'))
const SystemSettings = lazy(() => import('./views/system-settings'))
const NotFoundPage = lazy(() => import('./views/404-page/404-page'))

export const App = (): JSX.Element => (
  <Providers>
    <BrowserRouter>
      <ReactQueryProvider>
        <Flex bgColor="blackAlpha.100" justifyContent="center">
          <Routes>
            <Route element={<Layout />}>
              <Route
                path={AppRoute.HOME}
                element={
                  <Suspense fallback={<Spinner size="xs" p={4} />}>
                    <LandingPage />
                  </Suspense>
                }
              />
              <Route
                path={AppRoute.SYSTEM_SETTINGS}
                element={
                  <Suspense fallback={<Spinner size="xs" p={4} />}>
                    <SystemSettings />
                  </Suspense>
                }
              />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Flex>
      </ReactQueryProvider>
    </BrowserRouter>
  </Providers>
)
