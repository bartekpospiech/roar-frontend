import { test } from 'vitest'
import { expect } from 'vitest'

import { render, screen } from '@/test-utils'

import { CloseButton } from './close-button'

test('renders correctly and matches snapshot', async () => {
  const TEXT = 'Text'

  const { asFragment } = render(<CloseButton>{TEXT}</CloseButton>)

  const button = screen.getByRole('button')
  expect(button).toBeVisible()

  expect(asFragment()).toMatchSnapshot()
})

test('shows loading spinner and loading text when loading is true', () => {
  const TEXT = 'Submit'
  const LOADING_TEXT = 'Loading...'

  render(
    <CloseButton loading loadingText={LOADING_TEXT}>
      {TEXT}
    </CloseButton>
  )

  expect(screen.getByText(LOADING_TEXT)).toBeInTheDocument()
  expect(screen.getByRole('button')).toBeDisabled()
})
