import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@roar/locales/src/i18n'

import { App } from './app/App'

const el = document.getElementById('root')
if (el) {
  const root = createRoot(el)
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  )
} else {
  throw new Error('Could not find root element')
}
