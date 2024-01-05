import { Heading, Stack } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Heading> = {
  component: Heading,
}

export default meta
type Story = StoryObj<typeof Heading>

export const AllHeadings: Story = {
  render: args => (
    <Stack>
      <Heading as="h1" size="4xl" {...args}>
        (4xl) Lorem ipsum dolor sit amet
      </Heading>
      <Heading as="h2" size="3xl" {...args}>
        (3xl) Lorem ipsum dolor sit amet
      </Heading>
      <Heading as="h2" size="2xl" {...args}>
        (2xl) Lorem ipsum dolor sit amet
      </Heading>
      <Heading as="h2" size="xl" {...args}>
        (xl) Lorem ipsum dolor sit amet
      </Heading>
      <Heading as="h3" size="lg" {...args}>
        (lg) Lorem ipsum dolor sit amet
      </Heading>
      <Heading as="h4" size="md" {...args}>
        (md) Lorem ipsum dolor sit amet
      </Heading>
      <Heading as="h5" size="sm" {...args}>
        (sm) Lorem ipsum dolor sit amet
      </Heading>
      <Heading as="h6" size="xs" {...args}>
        (xs) Lorem ipsum dolor sit amet
      </Heading>
    </Stack>
  ),
}
