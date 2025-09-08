import { setupServer } from 'msw/node'

import { handlers } from './handlers'

export * from './constants'

export const server = setupServer(...handlers)
