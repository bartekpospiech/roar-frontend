import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Box } from './box'

test('renders correctly and matches snapshot', async () => {
  const BOX_CONTENT = 'Text'

  const { asFragment } = render(<Box>{BOX_CONTENT}</Box>)

  const box = screen.getByText(BOX_CONTENT)
  expect(box).toBeVisible()

  expect(asFragment()).toMatchSnapshot()
})
