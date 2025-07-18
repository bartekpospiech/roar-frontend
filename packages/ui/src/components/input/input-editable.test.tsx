import { expect, test } from 'vitest'

import { render, screen } from '@/test-utils'

import { EditableInput, EditablePreview, EditableRoot } from './input-editable'

const DEFAULT_VALUE = 'Test Value'

test('renders with defaultValue', () => {
  render(
    <EditableRoot defaultValue={DEFAULT_VALUE}>
      <EditablePreview />
      <EditableInput />
    </EditableRoot>
  )

  const preview = screen.getByText(DEFAULT_VALUE)
  expect(preview).toBeVisible()
})

test('renders correctly and matches snapshot', () => {
  const { asFragment } = render(
    <EditableRoot>
      <EditablePreview />
      <EditableInput />
    </EditableRoot>
  )

  expect(asFragment()).toMatchSnapshot()
})
