import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Grid } from './grid'

test('renders correctly and matches snapshot', async () => {
  const TEXT_CONTENT = 'Text'
  const { asFragment } = render(<Grid>{TEXT_CONTENT}</Grid>)

  const grid = screen.getByText(TEXT_CONTENT)
  expect(grid).toBeVisible()

  expect(asFragment()).toMatchSnapshot()
})
