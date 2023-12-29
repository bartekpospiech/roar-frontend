import { ChangeEvent } from 'react'
import {
  Select as ChakraSelect,
  SelectProps as ChakraSelectProps,
  FormControl,
  FormErrorMessage,
  FormLabel,
} from '@chakra-ui/react'

import { Text } from '../text/text'

type SelectProps = {
  options: { label: string; value: string; id: string }[]
  label: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  id: string
  isRequired?: boolean
  error?: string
  touched?: boolean
  placeholder?: string
  onChange?: (event: ChangeEvent<HTMLSelectElement>) => void
} & ChakraSelectProps

export const Select = ({
  id,
  isRequired,
  options,
  size,
  error,
  touched,
  label,
  placeholder,
  onChange,
  ...ChakraSelectProps
}: SelectProps) => (
  <FormControl id={id} isRequired={isRequired} isInvalid={Boolean(error) && touched}>
    <FormLabel fontSize="sm" color="blackAlpha.800">
      {label}
    </FormLabel>
    <ChakraSelect size={size} placeholder={placeholder} {...ChakraSelectProps} onChange={onChange}>
      {options.map(option => (
        <option key={option.id} value={option.value}>
          {option.label}
        </option>
      ))}
    </ChakraSelect>
    {Boolean(error) && touched && (
      <FormErrorMessage pos="absolute" bottom={-6}>
        <Text color="red.600">{error}</Text>
      </FormErrorMessage>
    )}
  </FormControl>
)
