import { PinInput } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof PinInput> = {
  component: PinInput,
  tags: ['autodocs'],
  argTypes: {
    isDisabled: { control: 'boolean' },
    fields: {
      control: { type: 'number' },
      defaultValue: 4,
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg'],
    },
    type: {
      control: { type: 'select' },
      options: ['text', 'number', 'email', 'password', 'tel', 'url'],
    },
    variant: {
      control: { type: 'select' },
      options: ['outline', 'filled', 'flushed', 'unstyled'],
    },
    id: { control: 'text' },
  },
}

export default meta
type Story = StoryObj<typeof PinInput>

export const Base: Story = {
  args: {
    id: 'pin-input',
    size: 'lg',
    variant: 'outline',
    manageFocus: true,
    onComplete: value => {
      alert(value)
    },
  },
  render: args => <PinInput {...args} />,
}
