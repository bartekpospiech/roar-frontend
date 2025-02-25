import { Box, Providers, Spinner } from '@roar/ui'
import { Provider as ChakraV3Provider } from '@roar/ui-v2'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { AuthLayout, Layout } from '@/components'

import ReactQueryProvider from '../react-query-provider'

import { AppRoute } from './app-route'

const CylinderList = lazy(() => import('../views/cylinder-list'))
const Cylinder = lazy(() => import('../views/cylinder'))
const LandingPage = lazy(() => import('../views/landing-page'))
const Login = lazy(() => import('../views/login'))
const Key = lazy(() => import('../views/key'))
const KeyList = lazy(() => import('../views/key-list'))
const Property = lazy(() => import('../views/property'))
const PropertyList = lazy(() => import('../views/property-list'))
const SystemSettings = lazy(() => import('../views/system-settings'))
const NotFoundPage = lazy(() => import('../views/404-page/404-page'))

export const App = (): JSX.Element => {
  const basePath = window.RUNTIME_CONFIG?.BASE_APP_CONTEXT_PATH || '/landlord/'

  return (
    <ChakraV3Provider>
      <Providers>
        <BrowserRouter basename={basePath}>
          <ReactQueryProvider>
            <Routes>
              <Route path="/" element={<AuthLayout />}>
                <Route
                  path={AppRoute.AUTH.LOGIN}
                  element={
                    <Suspense
                      fallback={
                        <Box mt={4} ml={4}>
                          <Spinner size="xs" />
                        </Box>
                      }
                    >
                      <Login />
                    </Suspense>
                  }
                />
              </Route>
              <Route element={<Layout />}>
                <Route
                  path={AppRoute.DASHBOARD}
                  element={
                    <Suspense
                      fallback={
                        <Box mt={4} ml={4}>
                          <Spinner size="xs" />
                        </Box>
                      }
                    >
                      <LandingPage />
                    </Suspense>
                  }
                />
                <Route
                  path={AppRoute.SYSTEM_SETTINGS}
                  element={
                    <Suspense
                      fallback={
                        <Box mt={4} ml={4}>
                          <Spinner size="xs" />
                        </Box>
                      }
                    >
                      <SystemSettings />
                    </Suspense>
                  }
                />
                <Route
                  path={AppRoute.KEYS.KEY_LIST}
                  element={
                    <Suspense fallback={<Spinner size="xs" p={4} />}>
                      <KeyList />
                    </Suspense>
                  }
                />
                <Route
                  path={AppRoute.KEYS.KEY}
                  element={
                    <Suspense
                      fallback={
                        <Box mt={4} ml={4}>
                          <Spinner size="xs" />
                        </Box>
                      }
                    >
                      <Key />
                    </Suspense>
                  }
                />
                <Route
                  path={AppRoute.CYLINDERS.CYLINDER_LIST}
                  element={
                    <Suspense
                      fallback={
                        <Box mt={4} ml={4}>
                          <Spinner size="xs" />
                        </Box>
                      }
                    >
                      <CylinderList />
                    </Suspense>
                  }
                />
                <Route
                  path={AppRoute.CYLINDERS.CYLINDER}
                  element={
                    <Suspense
                      fallback={
                        <Box mt={4} ml={4}>
                          <Spinner size="xs" />
                        </Box>
                      }
                    >
                      <Cylinder />
                    </Suspense>
                  }
                />
                <Route
                  path={AppRoute.PROPERTIES.PROPERTY_LIST}
                  element={
                    <Suspense fallback={<Spinner size="xs" p={4} />}>
                      <PropertyList />
                    </Suspense>
                  }
                />
                <Route
                  path={AppRoute.PROPERTIES.PROPERTY}
                  element={
                    <Suspense
                      fallback={
                        <Box mt={4} ml={4}>
                          <Spinner size="xs" />
                        </Box>
                      }
                    >
                      <Property />
                    </Suspense>
                  }
                />
              </Route>
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </ReactQueryProvider>
        </BrowserRouter>
      </Providers>
    </ChakraV3Provider>
  )
}
