import { Card } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Card> = {
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    isFirst: { control: 'boolean' },
    isStepper: { control: 'boolean' },
    height: { control: 'number' },
    top: { control: 'number' },
    padding: { control: 'number' },
  },
}

export default meta
type Story = StoryObj<typeof Card>

export const Base: Story = {
  args: {
    isFirst: true,
    isStepper: true,
    height: 480,
    top: 0,
    padding: 10,
  },
  render: args => (
    <Card {...args}>
      <p>Card component</p>
    </Card>
  ),
}
