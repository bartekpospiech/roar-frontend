import { userEvent } from '@testing-library/user-event'
import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { AccordionItem, AccordionItemContent, AccordionItemTrigger, AccordionRoot } from './accordion'

test('renders correctly and matches snapshot', async () => {
  const { asFragment } = render(
    <AccordionRoot>
      <AccordionItem value="item-1">
        <AccordionItemTrigger>First Item</AccordionItemTrigger>
        <AccordionItemContent>Some value</AccordionItemContent>
      </AccordionItem>
    </AccordionRoot>
  )

  expect(asFragment()).toMatchSnapshot()
})

test('is collapsed by default', async () => {
  const TRIGGER_TEXT = 'Section 1'
  const CONTENT_TEXT = 'Hidden content'

  render(
    <AccordionRoot collapsible>
      <AccordionItem value="item-1">
        <AccordionItemTrigger>{TRIGGER_TEXT}</AccordionItemTrigger>
        <AccordionItemContent>{CONTENT_TEXT}</AccordionItemContent>
      </AccordionItem>
    </AccordionRoot>
  )

  const trigger = screen.getByText(TRIGGER_TEXT)
  expect(trigger).toBeVisible()

  const content = screen.getByText(CONTENT_TEXT)
  expect(content).not.toBeVisible()
})

test('toggles state when `collapsible` is true', async () => {
  const TRIGGER_TEXT = 'Toggle Section'
  const CONTENT_TEXT = 'Toggleable content'

  const ITEM_VALUE = 'item-1'

  render(
    <AccordionRoot collapsible defaultValue={[ITEM_VALUE]}>
      <AccordionItem value={ITEM_VALUE}>
        <AccordionItemTrigger>{TRIGGER_TEXT}</AccordionItemTrigger>
        <AccordionItemContent>{CONTENT_TEXT}</AccordionItemContent>
      </AccordionItem>
    </AccordionRoot>
  )

  const trigger = screen.getByText(TRIGGER_TEXT)
  const content = document.querySelector('[data-part="item-content"]')

  expect(content).not.toHaveAttribute('data-state', 'closed')

  await userEvent.click(trigger)

  expect(content).toHaveAttribute('data-state', 'closed')

  await userEvent.click(trigger)

  expect(content).not.toHaveAttribute('data-state', 'closed')
})

test('expands content when trigger is clicked', async () => {
  const TRIGGER_TEXT = 'Expandable Section'
  const CONTENT_TEXT = 'Visible content after click'

  render(
    <AccordionRoot>
      <AccordionItem value="item-1">
        <AccordionItemTrigger>{TRIGGER_TEXT}</AccordionItemTrigger>
        <AccordionItemContent>{CONTENT_TEXT}</AccordionItemContent>
      </AccordionItem>
    </AccordionRoot>
  )

  const trigger = screen.getByText(TRIGGER_TEXT)
  const content = screen.getByText(CONTENT_TEXT)

  expect(content).not.toBeVisible()

  await userEvent.click(trigger)

  expect(content).toBeVisible()
})
