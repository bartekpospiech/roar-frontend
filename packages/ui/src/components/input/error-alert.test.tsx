import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { ErrorAlert } from './error-alert'

test('renders with text content and matches snapshot', () => {
  const TEXT_CONTENT = 'Something went wrong'
  const { asFragment } = render(<ErrorAlert>{TEXT_CONTENT}</ErrorAlert>)

  expect(screen.getByText(TEXT_CONTENT)).toBeInTheDocument()
  expect(asFragment()).toMatchSnapshot()
})
