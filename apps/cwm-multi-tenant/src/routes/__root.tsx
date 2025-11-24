import { Provider } from '@roar/ui'
import { QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import { NotFoundPage } from '@/components'
import { UserIdentity } from '@/utils'

const RootComponent = () => (
  <Provider>
    <Outlet />
    <TanStackRouterDevtools />
  </Provider>
)

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
  user: UserIdentity
}>()({
  component: RootComponent,
  notFoundComponent: () => <NotFoundPage />,
})
