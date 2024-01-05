import { Switch } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Switch> = {
  component: Switch,
  tags: ['autodocs'],
  argTypes: {
    isDisabled: { control: 'boolean' },
    isChecked: { control: 'boolean' },
    isReadOnly: { control: 'boolean' },
    label: { control: 'text' },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Switch>

export const Base: Story = {
  args: {
    isDisabled: false,
    size: 'md',
    label: 'Simple switch',
    id: 'test',
  },
  render: args => <Switch {...args} />,
}
