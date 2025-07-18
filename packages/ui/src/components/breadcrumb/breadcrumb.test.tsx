import { expect, test } from 'vitest'

import { renderWithRouter, screen } from '@/test-utils'

import { Breadcrumb } from './breadcrumb'

test('renders breadcrumb with paths and matches snapshot', () => {
  const TEST_PATHS = ['admin', 'cylinders', '29033']
  const { asFragment } = renderWithRouter(<Breadcrumb paths={TEST_PATHS} />)

  expect(screen.getByText('Dashboard')).toBeInTheDocument()
  expect(screen.getByText('Admin')).toBeInTheDocument()
  expect(screen.getByText('Cylinders')).toBeInTheDocument()
  expect(screen.getByText('29033')).toBeInTheDocument()

  expect(asFragment()).toMatchSnapshot()
})

test('renders links for each breadcrumb item', () => {
  const TEST_PATHS = ['admin', 'cylinders']
  renderWithRouter(<Breadcrumb paths={TEST_PATHS} />)

  const links = screen.getAllByRole('link')
  expect(links).toHaveLength(3)

  expect(links[0]).toHaveAttribute('href', '/dashboard')
  expect(links[1]).toHaveAttribute('href', '/admin')
  expect(links[2]).toHaveAttribute('href', '/admin/cylinders')
})

test('renders correctly with single path', () => {
  renderWithRouter(<Breadcrumb paths={['cylinders']} />)

  expect(screen.getByText('Cylinders')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: 'Cylinders' })).toHaveAttribute('href', '/cylinders')
})
