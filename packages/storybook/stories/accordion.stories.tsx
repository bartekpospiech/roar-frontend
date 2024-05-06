import { Accordion, AccordionItem } from '@roar/ui'

import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta<typeof Accordion> = {
  component: Accordion,
  tags: ['autodocs'],
  argTypes: {
    allowMultiple: { control: 'boolean' },
    allowToggle: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Accordion>

export const Single: Story = {
  args: {
    allowToggle: true,
  },
  parameters: {
    controls: { exclude: 'allowMultiple' },
  },
  render: args => (
    <Accordion {...args}>
      <AccordionItem title="Accordion example">Content goes here</AccordionItem>
    </Accordion>
  ),
}
export const Multiple: Story = {
  name: 'Multiple items',
  args: {
    allowToggle: true,
    allowMultiple: true,
  },
  render: args => (
    <Accordion {...args}>
      <AccordionItem title="Accordion item1">Content goes here1</AccordionItem>
      <AccordionItem title="Accordion item2">Content goes here2</AccordionItem>
      <AccordionItem title="Replacebale title" isTitleReplaced titleForReplace="It is replaced!">
        Content goes here2
      </AccordionItem>
    </Accordion>
  ),
}
