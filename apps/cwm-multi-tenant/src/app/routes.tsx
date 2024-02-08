import { Providers } from '@roar/ui'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import ReactQueryProvider from './react-query-provider'
import { LandingPage } from './views/landing-page'

export const App = (): JSX.Element => (
  <Providers>
    <BrowserRouter>
      <ReactQueryProvider>
        <Routes>
          <Route path="/" Component={LandingPage} />
        </Routes>
      </ReactQueryProvider>
    </BrowserRouter>
  </Providers>
)
