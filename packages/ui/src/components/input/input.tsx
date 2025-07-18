import { Input as ChakraInput, InputProps as ChakraInputProps } from '@chakra-ui/react'
import { forwardRef } from 'react'

import { FieldErrorText, FieldLabel, FieldRoot } from '../field/field'

type InputProps = {
  touched?: boolean
  error?: string
  label?: string
} & ChakraInputProps

export const Input = forwardRef<HTMLInputElement, InputProps>(({ touched, error, label, ...rest }, ref) => {
  return (
    <FieldRoot invalid={!!error && touched}>
      {label && (
        <FieldLabel fontSize="sm" color="black" fontWeight="semibold">
          {label}
        </FieldLabel>
      )}
      <ChakraInput ref={ref} {...rest} />
      {error && touched && <FieldErrorText color="red.600">{error}</FieldErrorText>}
    </FieldRoot>
  )
})

export { InputGroup } from '@chakra-ui/react'
