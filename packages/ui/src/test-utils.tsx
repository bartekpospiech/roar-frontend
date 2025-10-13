import { ChakraProvider } from '@chakra-ui/react'
import { system } from '@roar/design-system'
import { MemoryRouter } from '@tanstack/react-router'
import { render } from '@testing-library/react'
import { ReactNode } from 'react'

const Provider = ({ children }: { children: ReactNode }) => <ChakraProvider value={system}>{children}</ChakraProvider>

const renderWithProvider = (...[ui, options]: Parameters<typeof render>) =>
  render(ui, { wrapper: Provider, ...options })

export * from '@testing-library/react'
export { renderWithProvider as render }

export const renderWithRouter = (children: ReactNode) => renderWithProvider(<MemoryRouter>{children}</MemoryRouter>)
