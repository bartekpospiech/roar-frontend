import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { IconButton } from './icon-button'

test('renders correctly and matches snapshot', async () => {
  const TEXT = 'Text'
  const TEST_ICON = <svg>icon</svg>

  const { asFragment } = render(<IconButton icon={TEST_ICON}>{TEXT}</IconButton>)

  const button = screen.getByRole('button')
  expect(button).toBeVisible()

  expect(asFragment()).toMatchSnapshot()
})
