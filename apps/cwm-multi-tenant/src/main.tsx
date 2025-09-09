import '@roar/locales/src/i18n'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from '@/app/routes'

async function enableMocking() {
  if (process.env.NODE_ENV !== 'development') {
    return
  }

  const { worker } = await import('@/mocks')
  return worker.start()
}

const el = document.getElementById('root')
const root = createRoot(el ?? document.createElement('div'))
await enableMocking().then(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  )
})
