import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Flex } from './flex'

test('renders correctly and matches snapshot', async () => {
  const TEXT_CONTENT = 'Text'
  const { asFragment } = render(<Flex>{TEXT_CONTENT}</Flex>)

  const flex = screen.getByText(TEXT_CONTENT)
  expect(flex).toBeVisible()

  expect(asFragment()).toMatchSnapshot()
})
