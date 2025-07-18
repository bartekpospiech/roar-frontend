import { expect, test } from 'vitest'

import { render } from '@/test-utils'

import { Progress } from './progress'

test('matches snapshot', () => {
  const { asFragment } = render(
    <Progress.Root value={null} animated colorPalette="blue">
      <Progress.Track>
        <Progress.Range />
      </Progress.Track>
    </Progress.Root>
  )

  expect(asFragment()).toMatchSnapshot()
})
