import { userEvent } from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

import { render, screen } from '@/test-utils'

import { PinInput } from './pin-input'

test('renders correct number of input fields based on fields prop', () => {
  const FIELDS = 6

  render(<PinInput fields={FIELDS} value="" onChange={() => {}} />)

  const inputs = Array.from({ length: FIELDS }, (_, i) => screen.getByTestId(`pin-input-${i}`))

  expect(inputs).toHaveLength(FIELDS)
})

test('renders label when provided', () => {
  const LABEL_TEXT = 'Enter PIN'

  render(<PinInput fields={4} value="" onChange={() => {}} label={LABEL_TEXT} />)

  expect(screen.getByText(LABEL_TEXT)).toBeInTheDocument()
})

test('displays error message when `invalid` is true', () => {
  const ERROR_TEXT = 'Invalid PIN'

  render(<PinInput fields={4} value="" onChange={() => {}} error={ERROR_TEXT} invalid />)

  expect(screen.getByText(ERROR_TEXT)).toBeInTheDocument()
})

test('does not display error message when invalid is false', () => {
  const ERROR_TEXT = 'Invalid PIN'

  render(<PinInput fields={4} value="" onChange={() => {}} error={ERROR_TEXT} />)

  expect(screen.queryByText(ERROR_TEXT)).not.toBeInTheDocument()
})

test.skip('calls onChange when input changes', async () => {
  const user = userEvent.setup()
  const handleChange = vi.fn()
  render(<PinInput fields={4} value="" onChange={handleChange} />)

  const input = screen.getByTestId('pin-input-0')

  await user.type(input, '1')

  expect(handleChange).toHaveBeenCalled()
})

test('reflects value in input fields', () => {
  const FIELDS = 4

  render(<PinInput fields={FIELDS} value="1234" onChange={() => {}} />)

  const inputs = Array.from({ length: FIELDS }, (_, i) => screen.getByTestId(`pin-input-${i}`))

  expect(inputs[0]).toHaveValue('1')
  expect(inputs[1]).toHaveValue('2')
  expect(inputs[2]).toHaveValue('3')
  expect(inputs[3]).toHaveValue('4')
})

test('renders correctly and matches snapshot', () => {
  const { asFragment } = render(
    <PinInput fields={4} value="1234" onChange={() => {}} label="PIN" error="Error" invalid testId="pin-input" />
  )
  expect(asFragment()).toMatchSnapshot()
})
