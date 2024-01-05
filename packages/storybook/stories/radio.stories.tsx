import { Radio } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Radio> = {
  component: Radio,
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
type Story = StoryObj<typeof Radio>

export const Base: Story = {
  args: {
    isDisabled: false,
    size: 'md',
    label: 'Basic radio',
  },
  render: args => <Radio {...args} />,
}
