import { Text, Stack } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Text> = {
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    fontSize: {
      control: 'radio',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl'],
    },
    children: { control: 'text' },
    color: {
      control: { type: 'text' },
    },
    as: {
      control: 'select',
      options: [
        'b',
        'i',
        'u',
        'abbr',
        'cite',
        'code',
        'del',
        'em',
        'ins',
        'kbd',
        'mark',
        's',
        'samp',
        'sub',
        'sup',
        'var',
      ],
    },
  },
}

export default meta
type Story = StoryObj<typeof Text>

export const Base: Story = {
  args: {
    color: 'blackAlpha.900',
    fontWeight: 'normal',
    fontFamily: 'Noto Sans',
    fontSize: 'base',
  },
  render: args => <Text {...args}>CWM is the best</Text>,
}

export const Bold: Story = {
  args: {
    color: 'blackAlpha.900',
    fontWeight: 'bold',
    fontFamily: 'Noto Sans',
    fontSize: 'xl',
  },
  render: args => <Text {...args}>CWM is the best</Text>,
}

export const Variants: Story = {
  args: {
    color: 'blackAlpha.900',
    fontWeight: 'normal',
    fontFamily: 'Noto Sans',
  },
  render: args => (
    <Stack>
      <Text fontSize="xs" {...args}>
        CWM is the best
      </Text>
      <Text fontSize="sm" {...args}>
        CWM is the best
      </Text>
      <Text fontSize="md" {...args}>
        CWM is the best
      </Text>
      <Text fontSize="lg" {...args}>
        CWM is the best
      </Text>
      <Text fontSize="xl" {...args}>
        CWM is the best
      </Text>
      <Text fontSize="2xl" {...args}>
        CWM is the best
      </Text>
      <Text fontSize="3xl" {...args}>
        CWM is the best
      </Text>
      <Text fontSize="4xl" {...args}>
        CWM is the best
      </Text>
      <Text fontSize="5xl" {...args}>
        CWM is the best
      </Text>
      <Text fontSize="6xl" {...args}>
        CWM is the best
      </Text>
    </Stack>
  ),
}
