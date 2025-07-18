import * as vitest from 'vitest'

import { render, screen } from '@/test-utils'

import { Card } from './card'

vitest.describe('Card Component', () => {
  vitest.it('renders correctly with default props', () => {
    const { asFragment } = render(<Card>Test Content</Card>)
    vitest.expect(asFragment()).toMatchSnapshot()
  })

  vitest.it('renders children correctly', () => {
    render(<Card>Test Content</Card>)
    vitest.expect(screen.getByText('Test Content')).toBeInTheDocument()
  })

  vitest.it('applies custom height', () => {
    render(<Card height={600}>Test Content</Card>)
    const card = screen.getByText('Test Content')
    vitest.expect(card).toHaveStyle({ height: '600px' })
  })

  vitest.it('applies custom top margin', () => {
    render(<Card top={20}>Test Content</Card>)
    const card = screen.getByText('Test Content')
    vitest.expect(card).toHaveStyle({ marginTop: 'var(--chakra-spacing-20)' })
  })

  vitest.it('applies custom padding', () => {
    render(<Card padding={20}>Test Content</Card>)
    const card = screen.getByText('Test Content')
    vitest.expect(card).toHaveStyle({ padding: 'var(--chakra-spacing-20)' })
  })
})
