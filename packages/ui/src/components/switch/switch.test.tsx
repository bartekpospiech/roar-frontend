import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

import { render, screen } from '@/test-utils'

import { Switch } from './switch'

test('renders correctly and matches snapshot', () => {
  const { asFragment } = render(<Switch checked={false} onCheckedChange={() => {}} label={'Switch label'} />)

  expect(asFragment()).toMatchSnapshot()
})

test('`label` sets the label correctly', () => {
  const SWITCH_LABEL = 'Switch label'

  render(<Switch checked={false} onCheckedChange={() => {}} label={SWITCH_LABEL} />)

  const label = screen.getByLabelText(SWITCH_LABEL)

  expect(label).toBeVisible()
})

test('when `checked` is true checkbox input has `checked` attribute', () => {
  render(<Switch checked={true} onCheckedChange={() => {}} label="Label" />)

  const checkbox = screen.getByRole('checkbox')

  expect(checkbox).toHaveAttribute('checked')
})

test('when `checked` is false checkbox input does not have `checked` attribute', () => {
  render(<Switch checked={false} onCheckedChange={() => {}} label="Label" />)

  const checkbox = screen.getByRole('checkbox')

  expect(checkbox).not.toHaveAttribute('checked')
})

test('clicking switch calls onCheckedChange with correct argument', async () => {
  const CHECKED = false
  const onChangedChange = vi.fn()

  render(<Switch checked={CHECKED} onCheckedChange={onChangedChange} label="Label" />)

  const user = userEvent.setup()

  const switchRoot = screen.getByTestId('switch-root')

  await user.click(switchRoot)

  expect(onChangedChange).toHaveBeenCalledWith(!CHECKED)
})
