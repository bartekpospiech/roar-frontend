import { Providers } from '@roar/ui'
import { Provider as ChakraV3Provider } from '@roar/ui-v2'
import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { AuthLayout, Layout } from '@/components'
import { basePath } from '@/constants'

import ReactQueryProvider from '../react-query-provider'

import { ProtectedRoute, PublicRoute } from './components'

import { AppRoute, requiredPermissions } from '.'

const CylinderList = lazy(() => import('../views/cylinder-list'))
const Cylinder = lazy(() => import('../views/cylinder'))
const LandingPage = lazy(() => import('../views/landing-page'))
const Login = lazy(() => import('../views/login'))
const Key = lazy(() => import('../views/key'))
const KeyList = lazy(() => import('../views/key-list'))
const Property = lazy(() => import('../views/property'))
const PrivacyStatement = lazy(() => import('../views/privacy-statement'))
const PropertyList = lazy(() => import('../views/property-list'))
const SystemSettings = lazy(() => import('../views/system-settings'))
const NotFoundPage = lazy(() => import('../views/404-page/404-page'))

export const App = (): JSX.Element => (
  <ChakraV3Provider>
    <Providers>
      <ReactQueryProvider>
        <BrowserRouter basename={basePath}>
          <Routes>
            <Route path="/" element={<AuthLayout />}>
              <Route path={AppRoute.AUTH.LOGIN} element={<PublicRoute component={<Login />} />} />
            </Route>
            <Route element={<Layout />}>
              <Route
                path={AppRoute.DASHBOARD}
                element={
                  <ProtectedRoute component={<LandingPage />} requiredPermissions={requiredPermissions.DASHBOARD} />
                }
              />
              <Route
                path={AppRoute.SYSTEM_SETTINGS}
                element={
                  <ProtectedRoute
                    component={<SystemSettings />}
                    requiredPermissions={requiredPermissions.SYSTEM_SETTING}
                  />
                }
              />
              <Route
                path={AppRoute.KEYS.KEY_LIST}
                element={<ProtectedRoute component={<KeyList />} requiredPermissions={requiredPermissions.KEY_LIST} />}
              />
              <Route
                path={AppRoute.KEYS.KEY}
                element={<ProtectedRoute component={<Key />} requiredPermissions={requiredPermissions.KEY} />}
              />
              <Route
                path={AppRoute.CYLINDERS.CYLINDER_LIST}
                element={
                  <ProtectedRoute
                    component={<CylinderList />}
                    requiredPermissions={requiredPermissions.CYLINDER_LIST}
                  />
                }
              />
              <Route
                path={AppRoute.CYLINDERS.CYLINDER}
                element={<ProtectedRoute component={<Cylinder />} requiredPermissions={requiredPermissions.CYLINDER} />}
              />
              <Route
                path={AppRoute.PROPERTIES.PROPERTY_LIST}
                element={
                  <ProtectedRoute
                    component={<PropertyList />}
                    requiredPermissions={requiredPermissions.PROPERTY_LIST}
                  />
                }
              />
              <Route path={AppRoute.PRIVACY_STATEMENT} element={<PublicRoute component={<PrivacyStatement />} />} />
              <Route
                path={AppRoute.PROPERTIES.PROPERTY}
                element={<ProtectedRoute component={<Property />} requiredPermissions={requiredPermissions.PROPERTY} />}
              />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </ReactQueryProvider>
    </Providers>
  </ChakraV3Provider>
)
