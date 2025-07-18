import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'

import { render, screen, waitFor } from '@/test-utils'

import { LanguagePicker } from './language-picker'

const mockOptions = [
  { label: 'English', value: 'en', id: 'en', icon: () => <div>GB</div>, testId: 'en-lang-button' },
  { label: 'Polski', value: 'pl', id: 'pl', icon: () => <div>PL</div>, testId: 'pl-lang-button' },
]

test('renders all language options', async () => {
  const TRIGGER_TITLE = 'Language'

  const user = userEvent.setup()

  render(<LanguagePicker langString={TRIGGER_TITLE} options={mockOptions} selectedOption="en" onChange={() => {}} />)

  const button = screen.getByTestId('picker-button')

  await user.click(button)

  await waitFor(() => {
    expect(screen.getByTestId('en-lang-button')).toBeInTheDocument()
  })
})

test('calls onChange when a language is selected', async () => {
  const handleChange = vi.fn()
  render(<LanguagePicker options={mockOptions} selectedOption="en" onChange={handleChange} />)

  await userEvent.click(screen.getByTestId('picker-button'))
  await userEvent.click(await screen.findByTestId('pl-lang-button'))

  expect(handleChange).toHaveBeenCalledWith('pl')
})

test('matches snapshot', () => {
  const { asFragment } = render(<LanguagePicker options={mockOptions} selectedOption="en" langString="Language" />)
  expect(asFragment()).toMatchSnapshot()
})

test('displays the correct language label', () => {
  render(<LanguagePicker options={mockOptions} selectedOption="en" langString="Language" />)
  expect(screen.getByText('Language')).toBeInTheDocument()
})

test('should display all language options when clicked', async () => {
  const user = userEvent.setup()
  render(<LanguagePicker options={mockOptions} selectedOption="en" onChange={() => {}} />)

  await user.click(screen.getByTestId('picker-button'))

  await waitFor(() => {
    expect(screen.getByTestId('en-lang-button')).toBeInTheDocument()
    expect(screen.getByTestId('pl-lang-button')).toBeInTheDocument()
  })
})

test('should render language icons correctly', async () => {
  const user = userEvent.setup()
  render(<LanguagePicker options={mockOptions} selectedOption="en" onChange={() => {}} />)

  await user.click(screen.getByTestId('picker-button'))

  await waitFor(() => {
    expect(screen.getByText('GB')).toBeInTheDocument()
    expect(screen.getByText('PL')).toBeInTheDocument()
  })
})

test('should support custom language label', () => {
  const customLabel = 'Select Language'
  render(<LanguagePicker options={mockOptions} selectedOption="en" langString={customLabel} onChange={() => {}} />)

  expect(screen.getByText(customLabel)).toBeInTheDocument()
})
