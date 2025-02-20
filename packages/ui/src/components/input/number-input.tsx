import { IconButton, Input, useNumberInput } from '@chakra-ui/react'
import { MinusIcon, PlusIcon } from '@roar/icons'
import { Stack } from '@roar/ui-v2'

type NumberInputProps = {
  step?: number
  defaultValue?: number
  min?: number
  max?: number
  precision?: number
}

export const NumberInput = ({ step = 1, defaultValue = 0, min, max, precision }: NumberInputProps): JSX.Element => {
  const { getInputProps, getIncrementButtonProps, getDecrementButtonProps } = useNumberInput({
    step,
    defaultValue,
    min,
    max,
    precision,
  })

  const inc = getIncrementButtonProps()
  const dec = getDecrementButtonProps()
  const input = getInputProps()

  return (
    <Stack w="auto" maxW={36} align="center" direction="row">
      <IconButton {...dec} size="md" variant="outline" icon={<MinusIcon />} aria-label="Decrement" />
      <Input
        {...input}
        variant="outline"
        size="md"
        textAlign="center"
        px={1}
        value={input.value > 999 ? '+999' : input.value}
      />
      <IconButton {...inc} size="md" variant="outline" icon={<PlusIcon />} aria-label="Increment" />
    </Stack>
  )
}
