import { expect, test } from 'vitest'

import { render } from '@/test-utils'

import { Stack } from './stack'

test('renders correctly and matches snapshot', () => {
  const TEXT_CONTENT = 'Text'

  const { asFragment } = render(
    <Stack gap={4} direction={{ base: 'row', md: 'column' }} flex="1">
      {TEXT_CONTENT}
    </Stack>
  )

  expect(asFragment()).toMatchSnapshot()
})
