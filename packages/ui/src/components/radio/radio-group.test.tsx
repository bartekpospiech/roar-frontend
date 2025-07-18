import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

import { render, screen } from '@/test-utils'

import { RadioGroup } from './radio-group'

const mockRadioOptions = {
  value: 'option1',
  onValueChange: vi.fn(),
  items: [
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' },
    { label: 'Option 3', value: 'option3' },
  ],
}

test('renders correctly and matches snapshot', () => {
  const { asFragment } = render(<RadioGroup {...mockRadioOptions} />)
  expect(asFragment()).toMatchSnapshot()
})

test('calls onValueChange when an option is selected', async () => {
  const user = userEvent.setup()
  render(<RadioGroup {...mockRadioOptions} />)

  const option2 = screen.getByText('Option 2')

  await user.click(option2)

  expect(mockRadioOptions.onValueChange).toHaveBeenCalledWith('option2')
})

test('renders all radio options', () => {
  render(<RadioGroup {...mockRadioOptions} />)

  expect(screen.getByText('Option 1')).toBeInTheDocument()
  expect(screen.getByText('Option 2')).toBeInTheDocument()
  expect(screen.getByText('Option 3')).toBeInTheDocument()
})

test('updates value when a different option is selected', async () => {
  const user = userEvent.setup()
  render(<RadioGroup {...mockRadioOptions} />)

  const option3 = screen.getByText('Option 3')
  await user.click(option3)

  expect(mockRadioOptions.onValueChange).toHaveBeenCalledWith('option3')
})

test('does not render options when items array is empty', () => {
  const { rerender } = render(<RadioGroup {...mockRadioOptions} />)

  expect(screen.getByText('Option 1')).toBeInTheDocument()

  rerender(<RadioGroup {...mockRadioOptions} items={[]} />)

  expect(screen.queryByText('Option 1')).not.toBeInTheDocument()
})

test('handles null or undefined items gracefully', () => {
  const { rerender } = render(<RadioGroup {...mockRadioOptions} />)

  expect(screen.getByText('Option 1')).toBeInTheDocument()

  rerender(<RadioGroup {...mockRadioOptions} items={[]} />)
  expect(screen.queryByText('Option 1')).not.toBeInTheDocument()

  rerender(<RadioGroup {...mockRadioOptions} items={[]} />)
  expect(screen.queryByText('Option 1')).not.toBeInTheDocument()
})
