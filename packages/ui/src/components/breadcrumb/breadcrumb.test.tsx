import { expect, test } from 'vitest'

import { renderWithRouter, screen } from '@/test-utils'

import { Breadcrumb } from './breadcrumb'

test('renders breadcrumb with paths and matches snapshot', async () => {
  const TEST_PATHS = [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Key list', to: '/keys' },
    { label: 'Key information' },
  ]
  const { asFragment } = await renderWithRouter(<Breadcrumb paths={TEST_PATHS} />)

  expect(screen.getByText('Dashboard')).toBeInTheDocument()
  expect(screen.getByText('Key list')).toBeInTheDocument()
  expect(screen.getByText('Key information')).toBeInTheDocument()

  expect(asFragment()).toMatchSnapshot()
})

test('renders links for each breadcrumb item', async () => {
  const TEST_PATHS = [
    { label: 'Dashboard', to: '/dashboard' },
    { label: 'Key list', to: '/keys' },
  ]
  await renderWithRouter(<Breadcrumb paths={TEST_PATHS} />)

  const links = screen.getAllByRole('link')
  expect(links).toHaveLength(2)

  expect(links[0]).toHaveAttribute('href', '/dashboard')
  expect(links[1]).toHaveAttribute('href', '/keys')
})

test('renders correctly with single path', async () => {
  await renderWithRouter(<Breadcrumb paths={[{ label: 'Key list', to: '/keys' }]} />)

  expect(screen.getByText('Key list')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Key list' })).toHaveAttribute('href', '/keys')
})
