import { Input } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Input> = {
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    isDisabled: { control: 'boolean' },
    isRequired: { control: 'boolean' },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg'],
    },
    type: {
      control: { type: 'select' },
      options: ['text', 'number', 'email', 'password', 'tel', 'url'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Input>

export const Base: Story = {
  args: {
    isRequired: true,
    placeholder: 'Type something...',
    label: 'First name',
    w: '25%',
    onChange: e => {
      e.target.value
    },
  },
  render: args => <Input {...args} type="text" />,
}

export const Password: Story = {
  args: {
    ...Base.args,
    label: 'Password',
    type: 'password',
  },
}
