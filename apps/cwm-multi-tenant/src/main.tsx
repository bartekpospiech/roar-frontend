import '@roar/locales/src/i18n'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from '@/app/routes'

const el = document.getElementById('root')
const root = createRoot(el ?? document.createElement('div'))
root.render(
  <StrictMode>
    <App />
  </StrictMode>
)
