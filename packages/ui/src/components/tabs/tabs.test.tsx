import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'

import { render, screen, waitFor } from '@/test-utils'

import { Tabs } from './tabs'

const getMockedTabsSchema = () => [
  {
    id: 'tab-1',
    title: 'Tab 1',
  },
  {
    id: 'tab-2',
    title: 'Tab 2',
  },
  {
    id: 'tab-3',
    title: 'Tab 3',
  },
]

test('`defaultValue` sets the tab displayed by default', () => {
  const mockedTabsSchema = getMockedTabsSchema()

  render(
    <Tabs tabs={mockedTabsSchema} defaultValue="1">
      <div>First tab</div>
      <div>Second tab</div>
      <div>Third tab</div>
    </Tabs>
  )

  expect(screen.getByText('First tab')).not.toBeVisible()
  expect(screen.getByText('Second tab')).toBeVisible()
  expect(screen.getByText('Third tab')).not.toBeVisible()
})

test('clicking tab trigger changes currently displayed tab', async () => {
  const mockedTabsSchema = getMockedTabsSchema()

  render(
    <Tabs tabs={mockedTabsSchema} defaultValue="0">
      <div>First tab</div>
      <div>Second tab</div>
      <div>Third tab</div>
    </Tabs>
  )

  const user = userEvent.setup()

  const secondTabTrigger = screen.getByTestId('tabs-trigger-1')

  await user.click(secondTabTrigger)

  const firstTab = screen.getByText('First tab')
  const secondTab = screen.getByText('Second tab')

  await waitFor(() => {
    expect(firstTab).not.toBeVisible()
    expect(secondTab).toBeVisible()
  })
})

test('renders correctly and matches snapshot', () => {
  const mockedTabsSchema = getMockedTabsSchema()

  const { asFragment } = render(
    <Tabs tabs={mockedTabsSchema} defaultValue="0">
      <div>First tab</div>
      <div>Second tab</div>
      <div>Third tab</div>
    </Tabs>
  )

  expect(asFragment()).toMatchSnapshot()
})
