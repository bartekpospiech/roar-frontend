import { Tag } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Tag> = {
  component: Tag,
  tags: ['autodocs'],
  argTypes: {
    children: { control: 'text' },
    label: { control: 'text' },
    isClosable: {
      control: { type: 'boolean' },
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      control: 'radio',
      options: ['subtle', 'solid', 'outline'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Tag>

export const Base: Story = {
  args: {
    size: 'md',
    label: 'Tag',
    variant: 'subtle',
    colorScheme: 'brand',
    isClosable: true,
  },
  render: args => <Tag {...args} />,
}
