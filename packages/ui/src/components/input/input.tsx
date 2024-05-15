import {
  Input as ChakraInput,
  InputProps as ChakraInputProps,
  FormControl,
  FormErrorMessage,
  FormLabel,
} from '@chakra-ui/react'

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
}: InputProps): JSX.Element => (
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
    />
    {Boolean(error) && touched && (
      <FormErrorMessage pos="absolute" bottom={-6}>
        <Text color="red.600">{error}</Text>
      </FormErrorMessage>
    )}
  </FormControl>
)
