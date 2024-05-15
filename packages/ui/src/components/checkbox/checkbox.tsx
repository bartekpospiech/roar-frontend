import { Checkbox as ChakraCheckbox, CheckboxProps as ChakraCheckboxProps } from '@chakra-ui/react'
import { ChangeEvent } from 'react'

type CheckboxProps = {
  isChecked?: boolean
  isIndeterminate?: boolean
  isReadOnly?: boolean
  name?: string
  label?: string | JSX.Element
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void
} & ChakraCheckboxProps

export const Checkbox = ({
  label,
  isChecked,
  isIndeterminate,
  isReadOnly,
  name,
  onChange,
  ...ChakraCheckboxProps
}: CheckboxProps): JSX.Element => (
  <ChakraCheckbox
    name={name}
    isChecked={isChecked}
    isIndeterminate={isIndeterminate}
    isReadOnly={isReadOnly}
    onChange={onChange}
    {...ChakraCheckboxProps}
  >
    {label}
  </ChakraCheckbox>
)
