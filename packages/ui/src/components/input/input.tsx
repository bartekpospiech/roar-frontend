import {
  Input as ChakraInput,
  InputProps as ChakraInputProps,
  FormControl,
  FormErrorMessage,
  FormLabel,
} from '@chakra-ui/react'
import { forwardRef } from '@chakra-ui/react'

import { Text } from '../text/text'

type InputProps = {
  id: string
  defaultValue?: string
  type?: 'text' | 'number' | 'email' | 'password' | 'tel' | 'url'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  placeholder?: string
  error?: string
  isRequired?: boolean
  label?: string
  touched?: boolean
  onChange?: ChakraInputProps['onChange']
} & ChakraInputProps

export const Input = forwardRef<InputProps, typeof ChakraInput>(
  (
    {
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
    },
    ref
  ) => (
    <FormControl id={id} isRequired={isRequired} isInvalid={Boolean(error) && touched}>
      {label && (
        <FormLabel fontSize="sm" color="black" fontWeight="semibold">
          {label}
        </FormLabel>
      )}
      <ChakraInput
        value={value}
        placeholder={placeholder}
        defaultValue={defaultValue}
        type={type}
        size={size}
        onChange={onChange}
        sx={{
          '::-ms-reveal': {
            display: 'none',
          },
        }}
        {...ChakraInputProps}
        ref={ref}
      />
      {Boolean(error) && touched && (
        <FormErrorMessage mt={1}>
          <Text color="red.600">{error}</Text>
        </FormErrorMessage>
      )}
    </FormControl>
  )
)
