import { CheckIcon } from '@roar/icons'
import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Icon } from './icon'

test('renders correctly and matches snapshot', () => {
  const { asFragment } = render(
    <Icon name="check">
      <CheckIcon />
    </Icon>
  )
  expect(asFragment()).toMatchSnapshot()
})

test('renders the specified icon', () => {
  render(
    <Icon data-testid="icon">
      <CheckIcon />
    </Icon>
  )
  const icon = screen.getByTestId('icon')
  expect(icon).toBeInTheDocument()
})

test('renders with custom class name', () => {
  render(
    <Icon name="check" className="custom-icon" data-testid="icon">
      <CheckIcon />
    </Icon>
  )
  const icon = screen.getByTestId('icon')
  expect(icon).toHaveClass('custom-icon')
})

test('renders with custom styles', () => {
  render(
    <Icon name="check" style={{ opacity: 0.5 }} data-testid="icon">
      <CheckIcon />
    </Icon>
  )
  const icon = screen.getByTestId('icon')
  expect(icon).toHaveStyle({ opacity: 0.5 })
})

test('renders with aria-label for accessibility', () => {
  render(
    <Icon name="check" aria-label="Success icon">
      <CheckIcon />
    </Icon>
  )
  const icon = screen.getByLabelText('Success icon')
  expect(icon).toBeInTheDocument()
})

test('renders with aria-hidden when no aria-label is provided', () => {
  render(
    <Icon name="check" data-testid="icon">
      <CheckIcon />
    </Icon>
  )
  const icon = screen.getByTestId('icon')
  expect(icon).toHaveAttribute('aria-hidden', 'true')
})

test('forwards additional props to the icon element', () => {
  render(
    <Icon name="check" data-testid="icon" id="special-icon" role="img">
      <CheckIcon />
    </Icon>
  )
  const icon = screen.getByTestId('icon')
  expect(icon).toHaveAttribute('id', 'special-icon')
  expect(icon).toHaveAttribute('role', 'img')
})

test('renders with custom viewBox', () => {
  render(
    <Icon name="check" viewBox="0 0 24 24" data-testid="icon">
      <CheckIcon />
    </Icon>
  )
  const icon = screen.getByTestId('icon')
  expect(icon).toHaveAttribute('viewBox', '0 0 24 24')
})

test('renders without crashing when invalid icon name is provided', () => {
  // This test may need adjustment based on how your component handles invalid icons
  render(
    <Icon name="non-existent-icon" data-testid="icon">
      <CheckIcon />
    </Icon>
  )
  const icon = screen.getByTestId('icon')
  expect(icon).toBeInTheDocument()
})
