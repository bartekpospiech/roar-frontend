import { Checkbox } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Checkbox> = {
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    isDisabled: { control: 'boolean' },
    isChecked: { control: 'boolean' },
    label: { control: 'text' },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Checkbox>

export const Base: Story = {
  args: {
    isDisabled: false,
    size: 'md',
    label: 'Basic checkbox',
  },
  render: args => <Checkbox {...args} />,
}

export const CheckedAndDisabled: Story = {
  args: {
    isDisabled: true,
    isChecked: true,
    size: 'md',
    label: 'Another checkbox',
  },
  render: args => <Checkbox {...args} />,
}
