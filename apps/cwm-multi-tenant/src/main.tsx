import '@roar/locales/src/i18n'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from '@/app/routes'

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

enableMocking().then(() =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  )
)
