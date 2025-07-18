import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { FieldErrorText, FieldLabel, FieldRoot } from './field'

test('renders correctly and matches snapshot', async () => {
  const TEST_ID = 'field-root'

  const { asFragment } = render(
    <FieldRoot data-testid={TEST_ID}>
      <FieldLabel>Label</FieldLabel>
      <input />
      <FieldErrorText>Error text</FieldErrorText>
    </FieldRoot>
  )

  const root = screen.getByTestId(TEST_ID)
  expect(root).toBeVisible()

  expect(asFragment()).toMatchSnapshot()
})

test('renders FieldRoot with invalid state', () => {
  const TEST_ID = 'field-root'

  render(<FieldRoot data-testid={TEST_ID} invalid />)

  const root = screen.getByTestId(TEST_ID)
  expect(root).toHaveAttribute('data-invalid')
})

test('renders FieldLabel with correct text', () => {
  const LABEL_TEXT = 'Username'

  render(
    <FieldRoot>
      <FieldLabel>{LABEL_TEXT}</FieldLabel>
    </FieldRoot>
  )
  expect(screen.getByText(LABEL_TEXT)).toBeInTheDocument()
})

test('renders FieldErrorText when error is present', () => {
  const ERROR_TEXT = 'Error occurred'

  render(
    <FieldRoot invalid>
      <FieldErrorText>{ERROR_TEXT}</FieldErrorText>
    </FieldRoot>
  )
  expect(screen.getByText(ERROR_TEXT)).toBeInTheDocument()
})
