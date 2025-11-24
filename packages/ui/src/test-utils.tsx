import { ChakraProvider } from '@chakra-ui/react'
import { system } from '@roar/design-system'
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from '@tanstack/react-router'
import { render, screen, waitFor } from '@testing-library/react'
import { ReactNode } from 'react'
import { expect } from 'vitest'

const ROUTER_TEST_ID = 'router-test-id'

const Provider = ({ children }: { children: ReactNode }) => <ChakraProvider value={system}>{children}</ChakraProvider>

const renderWithProvider = (...[ui, options]: Parameters<typeof render>) =>
  render(ui, { wrapper: Provider, ...options })

const createTestRouter = (component: ReactNode) => {
  const rootRoute = createRootRoute({
    component: Outlet,
  })

  const componentRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => <div data-testid={ROUTER_TEST_ID}>{component}</div>,
  })

  return createRouter({
    routeTree: rootRoute.addChildren([componentRoute]),
    history: createMemoryHistory(),
  })
}

export const renderWithRouter = async (component: ReactNode) => {
  const router = createTestRouter(component)
  const rendered = renderWithProvider(<RouterProvider router={router} />)

  await waitFor(() => expect(screen.getByTestId(ROUTER_TEST_ID)).toBeInTheDocument())

  return rendered
}

export * from '@testing-library/react'
export { renderWithProvider as render }
