import { Provider } from '@roar/ui'
import { QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import { NotFoundPage } from '@/components'

const RootComponent = () => (
  <Provider>
    <Outlet />
    <TanStackRouterDevtools />
  </Provider>
)

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  component: RootComponent,
  notFoundComponent: () => <NotFoundPage />,
})
