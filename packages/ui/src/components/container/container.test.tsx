import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Container } from './container'

test('renders correctly and matches snapshot', async () => {
  const TEXT = 'Text'

  const { asFragment } = render(<Container>{TEXT}</Container>)

  const box = screen.getByText(TEXT)
  expect(box).toBeVisible()

  expect(asFragment()).toMatchSnapshot()
})
