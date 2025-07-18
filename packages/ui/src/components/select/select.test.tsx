import { expect, test, vi } from 'vitest'

import { fireEvent, render, screen } from '@/test-utils'

import { Select } from './select'

const mockOptions = [
  { value: 'low', label: 'Low', id: 'low-id' },
  { value: 'medium', label: 'Medium', id: 'medium-id' },
  { value: 'high', label: 'High', id: 'high-id' },
]

test('`id` prop sets the id of the root element to field::{id}', () => {
  const SELECT_ID = 'select-id'

  render(<Select options={[]} id={SELECT_ID} name="select" label="Select element" onChange={() => {}} />)

  expect(screen.getByTestId('select-root')).toHaveAttribute('id', 'field::' + SELECT_ID)
})

test('`name` prop sets the name of the select input', () => {
  const SELECT_NAME = 'select-name'

  render(<Select options={[]} id="select-id" name={SELECT_NAME} label="Select element" onChange={() => {}} />)

  expect(screen.getByTestId('select-input')).toHaveAttribute('name', SELECT_NAME)
})

test('`label` prop sets the select label text', () => {
  const SELECT_LABEL = 'Select element'
  const LABEL_TEST_ID = 'select-label'

  render(<Select options={[]} id="select-id" name="select" label={SELECT_LABEL} onChange={() => {}} />)

  expect(screen.getByTestId(LABEL_TEST_ID)).toHaveTextContent(SELECT_LABEL)
})

test('`placeholder` prop sets the select input placeholder', () => {
  const SELECT_PLACEHOLDER = 'Select placeholder'

  render(
    <Select
      options={[]}
      id="select-id"
      name="select"
      label="Select element"
      placeholder={SELECT_PLACEHOLDER}
      onChange={() => {}}
    />
  )

  expect(screen.getByTestId('select-input')).toHaveAttribute('placeholder', SELECT_PLACEHOLDER)
})

test('clicking toggle button shows options', () => {
  render(
    <Select
      options={mockOptions}
      id="select-id"
      name="select"
      label="Select element"
      placeholder="Select placeholder"
      onChange={() => {}}
    />
  )

  const toggle = screen.getByLabelText('toggle')

  fireEvent.click(toggle)

  const options = screen.getAllByTestId('select-option')

  options.forEach((option, index) => {
    expect(option).toBeVisible()
    expect(option).toHaveTextContent(mockOptions[index]?.label ?? '')
  })
})

test('clicking an option calls onChange', () => {
  const onChange = vi.fn()

  render(
    <Select
      options={mockOptions}
      id="select-id"
      name="select"
      label="Select element"
      placeholder="Select placeholder"
      onChange={onChange}
    />
  )

  const toggle = screen.getByLabelText('toggle')

  fireEvent.click(toggle)

  const [option] = screen.getAllByTestId('select-option')

  fireEvent.click(option!)

  expect(onChange).toHaveBeenCalled()
})

test('renders correctly and matches snapshot', () => {
  const { asFragment } = render(
    <Select
      options={mockOptions}
      id="select-id"
      name="select"
      label="Select element"
      placeholder="Select placeholder"
      onChange={() => {}}
    />
  )

  expect(asFragment()).toMatchSnapshot()
})
