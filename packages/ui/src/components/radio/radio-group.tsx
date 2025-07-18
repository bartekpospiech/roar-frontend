import { RadioGroup as ChakraRadioGroup } from '@chakra-ui/react'

import type { RadioGroupRootProps } from '@chakra-ui/react'

import { Stack } from '../stack/stack'

type RadioGroupProps = {
  value: string
  onValueChange: (value: string) => void
  direction?: 'row' | 'column' | 'row-reverse' | 'column-reverse'
  items: { label: string; value: string }[]
} & RadioGroupRootProps

export const RadioGroup = ({ value, onValueChange, direction, items }: RadioGroupProps) => {
  return (
    <ChakraRadioGroup.Root value={value} onValueChange={e => e.value !== null && onValueChange(e.value)}>
      <Stack gap="6" direction={direction}>
        {items.map(item => (
          <ChakraRadioGroup.Item key={item.value} value={item.value}>
            <ChakraRadioGroup.ItemHiddenInput />
            <ChakraRadioGroup.ItemIndicator />
            <ChakraRadioGroup.ItemText>{item.label}</ChakraRadioGroup.ItemText>
          </ChakraRadioGroup.Item>
        ))}
      </Stack>
    </ChakraRadioGroup.Root>
  )
}
