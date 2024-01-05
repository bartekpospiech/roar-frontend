import { Button, Menu } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const options = [
  { label: 'English', value: 'en', id: crypto.randomUUID() },
  { label: 'Polish', value: 'pl', id: crypto.randomUUID() },
  { label: 'Swedish', value: 'se', id: crypto.randomUUID() },
  { label: 'German', value: 'de', id: crypto.randomUUID() },
  { label: 'Finnish', value: 'fi', id: crypto.randomUUID() },
]

const meta: Meta<typeof Menu> = {
  component: Menu,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    title: { control: 'text' },
    color: { control: 'text' },
    autoSelect: {
      control: { type: 'boolean' },
    },
    closeOnSelect: {
      control: { type: 'boolean' },
    },
    type: {
      control: 'radio',
      options: ['radio', 'checkbox'],
    },
    variant: {
      control: 'radio',
      options: ['subtle', 'solid', 'outline'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Menu>

export const Base: Story = {
  args: {
    title: 'Select Language',
    options: options,
    type: 'radio',
  },
  render: args => (
    <Menu {...args}>
      <Button variant="outline" size="md">
        Menu
      </Button>
    </Menu>
  ),
}
