import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

import { render, screen, waitFor } from '@/test-utils'

import { Menu } from './menu'

const mockOptions = [
  { label: 'Option 1', value: 'option1', id: 'option1', testId: 'option1-item' },
  { label: 'Option 2', value: 'option2', id: 'option2', testId: 'option2-item' },
  { label: 'Option 3', value: 'option3', id: 'option3', testId: 'option3-item', isDisabled: true },
]

test('renders menu and opens on click', async () => {
  const TRIGGER_TEST_ID = 'menu-trigger'
  const user = userEvent.setup()

  render(
    <Menu>
      <button data-testid={TRIGGER_TEST_ID}>trigger</button>
    </Menu>
  )

  const trigger = screen.getByTestId(TRIGGER_TEST_ID)
  await user.click(trigger)

  await waitFor(() => {
    expect(trigger).toHaveAttribute('data-state', 'open')
  })
})

test('renders menu options correctly', async () => {
  const user = userEvent.setup()

  render(
    <Menu options={mockOptions}>
      <button data-testid="menu-trigger">Options</button>
    </Menu>
  )

  await user.click(screen.getByTestId('menu-trigger'))

  await waitFor(() => {
    expect(screen.getByTestId('option1-item')).toBeInTheDocument()
    expect(screen.getByTestId('option2-item')).toBeInTheDocument()
    expect(screen.getByTestId('option3-item')).toBeInTheDocument()
    expect(screen.getByText('Option 1')).toBeInTheDocument()
    expect(screen.getByText('Option 2')).toBeInTheDocument()
    expect(screen.getByText('Option 3')).toBeInTheDocument()
  })
})

test('calls onChange when an option is selected', async () => {
  const handleChange = vi.fn()
  const user = userEvent.setup()

  render(
    <Menu options={mockOptions} onChange={handleChange}>
      <button data-testid="menu-trigger">Select</button>
    </Menu>
  )

  await user.click(screen.getByTestId('menu-trigger'))
  await user.click(await screen.findByTestId('option1-item'))

  expect(handleChange).toHaveBeenCalledWith('option1')
})

test('renders radio type menu correctly', async () => {
  const user = userEvent.setup()

  render(
    <Menu options={mockOptions} type="radio" value="option1">
      <button data-testid="menu-trigger">Radio Options</button>
    </Menu>
  )

  await user.click(screen.getByTestId('menu-trigger'))

  await waitFor(() => {
    // Radio items should have CheckIcon for selected item
    expect(screen.getByTestId('option1-item')).toBeInTheDocument()
  })
})
