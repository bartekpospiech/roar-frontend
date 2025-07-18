import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Input } from './input'

test('renders with label', () => {
  const LABEL_TEXT = 'Username'

  render(<Input label={LABEL_TEXT} />)
  expect(screen.getByText(LABEL_TEXT)).toBeInTheDocument()
})

test('shows error message when touched is true and error is provided', () => {
  const ERROR_TEXT = 'Required field'
  const LABEL_TEXT = 'Email'

  render(<Input error={ERROR_TEXT} touched label={LABEL_TEXT} />)
  expect(screen.getByText(ERROR_TEXT)).toBeInTheDocument()
})

test('does not show error message when touched is false', () => {
  const ERROR_TEXT = 'Required field'
  const LABEL_TEXT = 'Email'

  render(<Input error={ERROR_TEXT} touched={false} label={LABEL_TEXT} />)
  expect(screen.queryByText(ERROR_TEXT)).not.toBeInTheDocument()
})

test('renders correctly and matches snapshot', () => {
  const LABEL_TEXT = 'Password'
  const ERROR_TEXT = 'Too short'

  const { asFragment } = render(<Input label={LABEL_TEXT} error={ERROR_TEXT} touched />)
  expect(asFragment()).toMatchSnapshot()
})
