import { ChangeEvent } from 'react'
import {
  Input as ChakraInput,
  InputProps as ChakraInputProps,
  FormControl,
  FormLabel,
  FormErrorMessage,
} from '@chakra-ui/react'

import { Text } from '../text/text'

type InputProps = {
  id: string
  defaultValue?: string
  type?: 'text' | 'number' | 'email' | 'password' | 'tel' | 'url'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  placeholder: string
  error?: string
  isRequired?: boolean
  label: string
  touched?: boolean
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void
} & ChakraInputProps

export const Input = ({
  defaultValue,
  id,
  type = 'text',
  size,
  placeholder,
  error,
  isRequired = false,
  label,
  value,
  touched,
  onChange,
  ...ChakraInputProps
}: InputProps) => (
  <FormControl
    id={id}
    isRequired={isRequired}
    isInvalid={Boolean(error) && touched}
  >
    <FormLabel fontSize="sm" color="blackAlpha.800">
      {label}
    </FormLabel>
    <ChakraInput
      value={value}
      placeholder={placeholder}
      defaultValue={defaultValue}
      type={type}
      size={size}
      onChange={onChange}
      {...ChakraInputProps}
    />
    {Boolean(error) && touched && (
      <FormErrorMessage pos="absolute" bottom={-6}>
        <Text color="red.600">{error}</Text>
      </FormErrorMessage>
    )}
  </FormControl>
)
