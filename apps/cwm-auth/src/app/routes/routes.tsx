import { Providers } from '@roar/ui'
import { BrowserRouter } from 'react-router-dom'

import ReactQueryProvider from '../react-query-provider'

import { RoutesDesktop } from './routes-desktop'
import { RoutesMobile } from './routes-mobile'

export const App = (): JSX.Element => (
  <Providers>
    <BrowserRouter>
      <ReactQueryProvider>
        <RoutesDesktop />
        <RoutesMobile />
      </ReactQueryProvider>
    </BrowserRouter>
  </Providers>
)
