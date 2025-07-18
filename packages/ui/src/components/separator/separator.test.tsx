import { expect, test } from 'vitest'

import { render } from '@/test-utils'

import { Separator } from './separator'

test('renders correctly and matches snapshot', () => {
  const { asFragment } = render(<Separator orientation="vertical" mx={4} h={4} borderColor="blackAlpha.700" w="1px" />)

  expect(asFragment()).toMatchSnapshot()
})
