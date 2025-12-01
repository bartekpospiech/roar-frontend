import { QueryClient } from '@tanstack/react-query'
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

import { UserIdentity } from '@/utils'

const RootComponent = () => (
  <>
    <Outlet />
    <TanStackRouterDevtools />
  </>
)

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
  user: UserIdentity
}>()({
  component: RootComponent,
})
