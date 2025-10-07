import { expect, test } from 'vitest'

import { renderWithRouter, screen } from '@/test-utils'

import { Breadcrumb } from './breadcrumb'

test('renders breadcrumb with paths and matches snapshot', () => {
  const TEST_PATHS = [
    { label: 'key list', link: 'keys' },
    { label: 'key information', link: null },
  ]
  const { asFragment } = renderWithRouter(<Breadcrumb paths={TEST_PATHS} />)

  expect(screen.getByText('Dashboard')).toBeInTheDocument()
  expect(screen.getByText('Key list')).toBeInTheDocument()
  expect(screen.getByText('Key information')).toBeInTheDocument()

  expect(asFragment()).toMatchSnapshot()
})

test('renders links for each breadcrumb item', () => {
  const TEST_PATHS = [
    { label: 'key list', link: 'keys' },
    { label: 'key information', link: null },
  ]
  renderWithRouter(<Breadcrumb paths={TEST_PATHS} />)

  const links = screen.getAllByRole('link')
  expect(links).toHaveLength(2)

  expect(links[0]).toHaveAttribute('href', '/dashboard')
  expect(links[1]).toHaveAttribute('href', '/keys')
})

test('renders correctly with single path', () => {
  renderWithRouter(<Breadcrumb paths={[{ label: 'key list', link: 'keys' }]} />)

  expect(screen.getByText('Key list')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Key list' })).toHaveAttribute('href', '/keys')
})
