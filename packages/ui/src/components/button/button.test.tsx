import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Button } from './button'

test('renders correctly and matches snapshot', async () => {
  const TEXT = 'Text'

  const { asFragment } = render(<Button>{TEXT}</Button>)

  const box = screen.getByText(TEXT)
  expect(box).toBeVisible()

  expect(asFragment()).toMatchSnapshot()
})

test('shows loading spinner and loading text when loading is true', () => {
  const TEXT = 'Submit'
  const LOADING_TEXT = 'Loading...'

  render(
    <Button loading loadingText={LOADING_TEXT}>
      {TEXT}
    </Button>
  )

  expect(screen.getByText(LOADING_TEXT)).toBeInTheDocument()
  expect(screen.getByRole('button')).toBeDisabled()
})
