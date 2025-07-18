import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Popover } from './popover'

test('matches snapshot', () => {
  const { asFragment } = render(
    <Popover buttonTrigger={<button>open</button>}>
      <div>content</div>
    </Popover>
  )

  expect(asFragment()).toMatchSnapshot()
})

test('content is not visible by default', () => {
  render(
    <Popover buttonTrigger={<button>open</button>}>
      <div>content</div>
    </Popover>
  )

  expect(screen.getByText('content')).not.toBeVisible()
})

test('component passed to `buttonTrigger` is rendered correctly', async () => {
  const TRIGGER_TEST_ID = 'popover-trigger'

  render(
    <Popover buttonTrigger={<button data-testid={TRIGGER_TEST_ID}>open</button>}>
      <div>content</div>
    </Popover>
  )

  expect(screen.getByTestId(TRIGGER_TEST_ID)).toBeVisible()
})

test('clicking `buttonTrigger` makes content visible', async () => {
  const TRIGGER_TEST_ID = 'popover-trigger'

  render(
    <Popover buttonTrigger={<button data-testid={TRIGGER_TEST_ID}>open</button>}>
      <div>content</div>
    </Popover>
  )

  const user = userEvent.setup()

  const button = screen.getByTestId(TRIGGER_TEST_ID)

  await user.click(button)

  expect(screen.getByText('content')).toBeVisible()
})
