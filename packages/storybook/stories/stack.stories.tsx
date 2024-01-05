import { Box, Stack, StackProps } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

type StackWithCountProps = {
  count: number
} & StackProps
const meta: Meta<StackWithCountProps> = {
  component: Stack,
  tags: ['autodocs'],
  argTypes: {
    count: {
      control: { type: 'number', min: 0, max: 10 },
    },
    spacing: {
      control: { type: 'range', min: 0.5, max: 96 },
    },
    direction: {
      control: { type: 'radio' },
      options: ['row', 'column', 'row-reverse', 'column-reverse'],
    },
  },
}
export default meta

type Story = StoryObj<StackWithCountProps>
const ChildGenerator = ({ count }: { count: number }) => (
  <>
    {Array.from({ length: count }).map((_, index) => (
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        color="white"
        key={index}
        w="30px"
        h="30px"
        bg="brand.600"
      >
        {index + 1}
      </Box>
    ))}
  </>
)
export const Base: Story = {
  args: {
    count: 4,
    direction: 'row',
    spacing: 4,
  },
  render: args => (
    <Stack {...args}>
      <ChildGenerator count={args.count} />
    </Stack>
  ),
}
