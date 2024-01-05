import { Button, Stack } from '@roar/ui'
import { ArrowLeftIcon } from '@roar/icons'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Button> = {
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    isDisabled: { control: 'boolean' },
    isLoading: { control: 'boolean' },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg'],
    },
    variant: {
      control: { type: 'select' },
      options: ['solid', 'outline', 'ghost', 'link'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Solid: Story = {
  args: {
    isDisabled: false,
    isLoading: false,
    size: 'md',
    variant: 'solid',
  },
  render: args => (
    <Button leftIcon={<ArrowLeftIcon />} {...args}>
      Solid Button
    </Button>
  ),
}
export const Outline: Story = {
  args: {
    ...Solid.args,
    variant: 'outline',
  },
  render: args => <Button {...args}>Outline Button</Button>,
}
export const Ghost: Story = {
  args: {
    ...Solid.args,
    variant: 'ghost',
  },
  render: args => <Button {...args}>Ghost Button</Button>,
}
export const Link: Story = {
  args: {
    ...Solid.args,
    variant: 'link',
  },
  render: args => <Button {...args}>Link Button</Button>,
}
export const WithVariants: Story = {
  name: 'With variants',
  args: {
    isDisabled: false,
    isLoading: false,
    size: 'md',
  },
  parameters: {
    controls: { exclude: 'variant' },
  },
  render: args => (
    <Stack direction="row" spacing={4} alignItems="center" justifyContent="center" p={4}>
      <Button {...args} variant="solid">
        Solid Button
      </Button>
      <Button {...args} variant="outline">
        Outline Button
      </Button>
      <Button {...args} variant="ghost">
        Ghost Button
      </Button>
      <Button {...args} variant="link">
        Link Button
      </Button>
    </Stack>
  ),
}
export const WithIcons: Story = {
  name: 'With icons',
  args: {
    ...WithVariants.args,
  },
  parameters: {
    controls: { exclude: 'variant' },
  },
  render: args => (
    <Stack direction="row" spacing={4} alignItems="center" justifyContent="center" p={4}>
      <Button {...args} variant="solid" leftIcon={<ArrowLeftIcon />}>
        Solid Button
      </Button>
      <Button {...args} variant="outline" leftIcon={<ArrowLeftIcon />}>
        Outline Button
      </Button>
      <Button {...args} variant="ghost" leftIcon={<ArrowLeftIcon />}>
        Ghost Button
      </Button>
      <Button {...args} variant="link" leftIcon={<ArrowLeftIcon />}>
        Link Button
      </Button>
    </Stack>
  ),
}
