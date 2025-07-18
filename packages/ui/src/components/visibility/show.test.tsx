import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Show } from './show'

const CONTENT_TEST_ID = 'show-content'

test('does not render children when `when` is false', () => {
  render(
    <Show when={false}>
      <span data-testid={CONTENT_TEST_ID}>Visible Content</span>
    </Show>
  )

  expect(screen.queryByTestId(CONTENT_TEST_ID)).not.toBeInTheDocument()
})

test('renders children when `when` is true', () => {
  render(
    <Show when={true}>
      <span data-testid={CONTENT_TEST_ID}>Visible Content</span>
    </Show>
  )

  expect(screen.getByTestId(CONTENT_TEST_ID)).toBeVisible()
})

test('Renders correctly and matches snapshot', () => {
  const { asFragment } = render(<Show when={true}>Visible Content</Show>)

  expect(asFragment()).toMatchSnapshot()
})
