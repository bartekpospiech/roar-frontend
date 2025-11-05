import { Provider } from '@roar/ui'
import { createRootRoute, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import { NotFoundPage } from '@/components'

import ReactQueryProvider from '../react-query-provider'

const RootLayout = () => (
  <Provider>
    <ReactQueryProvider>
      <Outlet />
      <TanStackRouterDevtools />
    </ReactQueryProvider>
  </Provider>
)

export const Route = createRootRoute({ component: RootLayout, notFoundComponent: () => <NotFoundPage /> })
