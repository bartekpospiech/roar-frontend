import { Spinner } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Spinner> = {
  component: Spinner,
  tags: ['autodocs'],
  argTypes: {
    speed: { control: 'text' },
    color: {
      control: { type: 'text' },
    },
    size: {
      control: 'radio',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    colorScheme: { control: { type: 'text' } },
  },
}

export default meta
type Story = StoryObj<typeof Spinner>

export const Base: Story = {
  args: {
    colorScheme: 'teal',
    speed: '0.75s',
    size: 'md',
  },
  render: args => <Spinner {...args} />,
}
