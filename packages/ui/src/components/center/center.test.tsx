import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Center } from './center'

test('renders correctly and matches snapshot', async () => {
  const TEXT = 'Text'

  const { asFragment } = render(<Center>{TEXT}</Center>)

  const box = screen.getByText(TEXT)
  expect(box).toBeVisible()

  expect(asFragment()).toMatchSnapshot()
})
