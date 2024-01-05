import { Select, Box } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const options = [
  { label: 'CWM', value: 'cwm', id: crypto.randomUUID() },
  { label: 'CWM Two', value: 'cwm_two', id: crypto.randomUUID() },
  { label: 'CWM Three', value: 'cwm_three', id: crypto.randomUUID() },
]

const meta: Meta<typeof Select> = {
  component: Select,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    label: { control: 'text' },
    color: {
      control: { type: 'text' },
    },
    size: {
      control: 'radio',
      options: ['xs', 'sm', 'md', 'lg'],
    },
    isRequired: { control: 'boolean' },
    isInvalid: { control: 'boolean' },
    isDisabled: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Select>

export const Base: Story = {
  args: {
    size: 'md',
    options: options,
    label: 'Simple select',
    isDisabled: false,
    isRequired: true,
    placeholder: 'Select something...',
    onChange: e => {
      e.target.value
    },
  },
  render: args => (
    <Box w="25%">
      <Select {...args} />
    </Box>
  ),
}
