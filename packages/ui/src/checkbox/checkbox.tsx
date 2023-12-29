'use client'

import { ChangeEvent } from 'react'
import { Checkbox as ChakraCheckbox, CheckboxProps as ChakraCheckboxProps } from '@chakra-ui/react'

type CheckboxProps = {
  isChecked?: boolean
  isIndeterminate?: boolean
  isReadOnly?: boolean
  name?: string
  label?: string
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
}: CheckboxProps) => (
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
