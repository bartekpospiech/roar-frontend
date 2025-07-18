import { expect, test, vi } from 'vitest'

import { fireEvent, render, screen } from '@/test-utils'

import { Drawer } from './drawer'

test('matches snapshot when `open` is true', () => {
  const { asFragment } = render(
    <Drawer header="Header" open={true} onClose={() => {}} id="drawer">
      Content
    </Drawer>
  )

  expect(asFragment()).toMatchSnapshot()
})

test('header text visible when `open` set to true', async () => {
  const TEST_HEADER = 'Header'

  render(
    <Drawer header={TEST_HEADER} open={true} onClose={() => {}} id="drawer">
      Content
    </Drawer>
  )

  expect(screen.getByText(TEST_HEADER)).toBeVisible()
})

test('renders content when `open` set to true', async () => {
  const CONTENT_TEST_ID = 'drawer-content'
  const CONTENT_TEXT = 'Drawer content'

  render(
    <Drawer header="Header" open={true} onClose={() => {}} id="drawer">
      <div data-testid={CONTENT_TEST_ID}>{CONTENT_TEXT}</div>
    </Drawer>
  )

  expect(screen.getByTestId(CONTENT_TEST_ID)).toBeVisible()
  expect(screen.getByText(CONTENT_TEXT)).toBeVisible()
})

test('`onClose` is called when close trigger is pressed', async () => {
  const onClose = vi.fn()

  render(
    <Drawer header="Header" open={true} onClose={onClose} id="drawer">
      Content
    </Drawer>
  )

  const button = screen.getByTestId('close-trigger')

  fireEvent.click(button)

  expect(onClose).toHaveBeenCalled()
})
