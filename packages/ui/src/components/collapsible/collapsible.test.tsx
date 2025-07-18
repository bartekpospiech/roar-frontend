import { expect, test, vi } from 'vitest'

import { fireEvent, render, screen } from '@/test-utils'

import { CollapsibleContent, CollapsibleRoot, CollapsibleTrigger } from './collapsible'

const CONTENT_TEST_ID = 'collapsible-content'
const ROOT_TEST_ID = 'collapsible-root'

const renderCollapsible = (isOpen: boolean, onToggle = () => {}) =>
  render(
    <CollapsibleRoot open={isOpen} data-testid={ROOT_TEST_ID}>
      <CollapsibleTrigger onClick={onToggle}>Toggle</CollapsibleTrigger>
      <CollapsibleContent data-testid={CONTENT_TEST_ID}>Collapsible Content</CollapsibleContent>
    </CollapsibleRoot>
  )

test('renders correctly and matches snapshot', () => {
  const { asFragment } = renderCollapsible(false)

  const collapsible = screen.getByTestId(ROOT_TEST_ID)
  expect(collapsible).toBeVisible()

  expect(asFragment()).toMatchSnapshot()
})

test('renders content when open is true', () => {
  renderCollapsible(true)
  const content = screen.getByTestId(CONTENT_TEST_ID)
  expect(content).toBeVisible()
})

test('hides content when open is false', () => {
  renderCollapsible(false)
  const content = screen.getByTestId(CONTENT_TEST_ID)
  expect(content).not.toBeVisible()
})

test('calls onToggle when trigger is clicked', () => {
  const onToggle = vi.fn()
  renderCollapsible(false, onToggle)

  const trigger = screen.getByRole('button')
  fireEvent.click(trigger)

  expect(onToggle).toHaveBeenCalledTimes(1)
})
