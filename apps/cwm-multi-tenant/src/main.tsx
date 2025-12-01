import '@roar/locales/src/i18n'

import { Provider, Spinner } from '@roar/ui'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { createRouter, RouterProvider } from '@tanstack/react-router'
import { StrictMode } from 'react'
import ReactDOM from 'react-dom/client'

import { basePath } from '@/constants'

import { NotFoundPage } from './components'
import { routeTree } from './routeTree.gen'
import { createUserIdentity } from './utils'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
    },
  },
})

const router = createRouter({
  routeTree,
  context: {
    queryClient,
    user: createUserIdentity(),
  },
  defaultPreloadStaleTime: 0,
  defaultPendingComponent: () => <Spinner size="xs" m={4} color="primary.default" />,
  defaultNotFoundComponent: () => <NotFoundPage />,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const enableMocking = async () => {
  if (import.meta.env.MODE !== 'msw') {
    return
  }
  const { worker } = await import('@roar/mocks/src/msw/browser')
  return worker.start({
    serviceWorker: {
      url: '/landlord/mockServiceWorker.js',
    },
  })
}

enableMocking().then(() => {
  const rootElement = document.getElementById('root')!
  if (!rootElement.innerHTML) {
    const root = ReactDOM.createRoot(rootElement)
    root.render(
      <StrictMode>
        <QueryClientProvider client={queryClient}>
          <Provider>
            <RouterProvider router={router} basepath={basePath} />
          </Provider>
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </StrictMode>
    )
  }
})
