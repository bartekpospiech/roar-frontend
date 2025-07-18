import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

import { render, screen } from '@/test-utils'

import { Checkbox } from './checkbox'

test('renders correctly and matches snapshot', () => {
  const { asFragment } = render(<Checkbox label="Checkbox Label" />)
  expect(asFragment()).toMatchSnapshot()
})

test('renders checkbox with label', () => {
  render(<Checkbox label="Checkbox Label" />)
  expect(screen.getByText('Checkbox Label')).toBeInTheDocument()
  expect(screen.getByRole('checkbox')).toBeInTheDocument()
})

test('renders checkbox that is initially unchecked', () => {
  render(<Checkbox label="Checkbox Label" />)
  expect(screen.getByRole('checkbox')).not.toBeChecked()
})

test('renders checkbox that is initially checked when defaultChecked is true', () => {
  render(<Checkbox label="Checkbox Label" defaultChecked />)
  expect(screen.getByRole('checkbox')).toBeChecked()
})

test('renders checkbox with checked state when checked prop is true', () => {
  render(<Checkbox label="Checkbox Label" isChecked />)
  expect(screen.getByRole('checkbox')).toBeChecked()
})

test('renders disabled checkbox when disabled prop is true', () => {
  render(<Checkbox label="Checkbox Label" disabled />)
  const checkbox = screen.getByRole('checkbox')
  expect(checkbox).toBeDisabled()
})

test('calls onChange when checkbox is clicked', async () => {
  const handleChange = vi.fn()
  const user = userEvent.setup()

  render(<Checkbox label="Checkbox Label" onChange={handleChange} />)

  await user.click(screen.getByRole('checkbox'))

  expect(handleChange).toHaveBeenCalledTimes(1)
  expect(handleChange).toHaveBeenCalledWith(
    expect.objectContaining({
      target: expect.objectContaining({ checked: true }),
    })
  )
})
test('does not call onChange when checkbox is disabled', async () => {
  const handleChange = vi.fn()
  const user = userEvent.setup()

  render(<Checkbox label="Checkbox Label" disabled onChange={handleChange} />)

  await user.click(screen.getByRole('checkbox'))

  expect(handleChange).not.toHaveBeenCalled()
})

test('renders checkbox with invalid state', () => {
  render(<Checkbox label="Checkbox Label" isInvalid />)
  const checkbox = screen.getByRole('checkbox')
  expect(checkbox).toHaveAttribute('aria-invalid', 'true')
})
