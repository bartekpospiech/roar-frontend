import { Checkbox as ChakraCheckbox } from '@chakra-ui/react'

import type { CheckboxRootProps } from '@chakra-ui/react'

export type CheckboxProps = {
  isInvalid?: boolean
  isChecked?: boolean
  isIndeterminate?: boolean
  isReadOnly?: boolean
  name?: string
  label?: string | React.JSX.Element
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
} & Omit<CheckboxRootProps, 'children'>

export const Checkbox = ({
  label,
  isInvalid = false,
  isChecked,
  isReadOnly,
  name,
  onChange,
  ...ChakraCheckboxProps
}: CheckboxProps): React.JSX.Element => (
  <ChakraCheckbox.Root
    name={name}
    checked={isChecked}
    readOnly={isReadOnly}
    onChange={onChange}
    invalid={isInvalid}
    {...ChakraCheckboxProps}
  >
    <ChakraCheckbox.HiddenInput />
    <ChakraCheckbox.Control />
    <ChakraCheckbox.Label>{label}</ChakraCheckbox.Label>
  </ChakraCheckbox.Root>
)
