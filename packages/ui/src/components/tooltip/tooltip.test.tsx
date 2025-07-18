import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { Tooltip } from './tooltip'

test('matches snapshot', () => {
  const { asFragment } = render(
    <Tooltip content={'Tooltip text'}>
      <button>Trigger</button>
    </Tooltip>
  )

  screen.debug()

  expect(asFragment()).toMatchSnapshot()
})

test('Tooltip trigger is visible', async () => {
  const TRIGGER_TEST_ID = 'tooltip-trigger'
  const TRIGGER_TEXT = 'Trigger me'

  render(
    <Tooltip content="Content">
      <button data-testid={TRIGGER_TEST_ID}>{TRIGGER_TEXT}</button>
    </Tooltip>
  )

  const trigger = await screen.findByTestId(TRIGGER_TEST_ID)

  expect(trigger).toBeVisible()
  expect(trigger).toHaveTextContent(TRIGGER_TEXT)
})

test('`content` is visible when hovering over trigger', async () => {
  const CONTENT_TEST_ID = 'tooltip-content'
  const CONTENT_TEXT = 'This is content'

  const user = userEvent.setup()

  render(
    <Tooltip content={<div data-testid={CONTENT_TEST_ID}>{CONTENT_TEXT}</div>}>
      <button>Trigger</button>
    </Tooltip>
  )

  await user.hover(screen.getByText('Trigger'))

  const content = await screen.findByTestId(CONTENT_TEST_ID)

  expect(content).toBeVisible()
  expect(content).toHaveTextContent(CONTENT_TEXT)
})

test('with `disabled` set to true content is not visible when hovering over trigger', async () => {
  const CONTENT_TEST_ID = 'tooltip-content'
  const CONTENT_TEXT = 'This is content'

  const user = userEvent.setup()

  render(
    <Tooltip content={<div data-testid={CONTENT_TEST_ID}>{CONTENT_TEXT}</div>} disabled>
      <button>Trigger</button>
    </Tooltip>
  )

  await user.hover(screen.getByText('Trigger'))

  expect(screen.queryByTestId(CONTENT_TEST_ID)).not.toBeInTheDocument()
})

test('with `showArror` set to true arrow is visible when hovering over trigger', async () => {
  const user = userEvent.setup()

  render(
    <Tooltip content={<div>This is content</div>} showArrow>
      <button>Trigger</button>
    </Tooltip>
  )

  await user.hover(screen.getByText('Trigger'))

  expect(await screen.findByTestId('tooltip-arrow')).toBeVisible()
})
