import { expect, test } from 'vitest'

import { render } from '@/test-utils'

import { Wrap } from './wrap'

test('Renders correctly and matches snapshot', () => {
  const { asFragment } = render(
    <Wrap gap={4}>
      <div>Item 1</div>
      <div>Item 2</div>
    </Wrap>
  )

  expect(asFragment()).toMatchSnapshot()
})
