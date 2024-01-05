import {
  PinInput as ChakraPinInput,
  PinInputProps as CharkaPinInputProps,
  PinInputField,
  FormControl,
  FormLabel,
  FormErrorMessage,
} from '@chakra-ui/react'

import { Spinner } from '../spinner/spinner'
import { Text } from '../text/text'

type PinInputProps = {
  gap?: number
  fields?: number
  id: string
  size?: 'lg' | 'md' | 'sm' | 'xs'
  autoFocus?: boolean
  manageFocus?: boolean
  label?: string
  opt?: boolean
  isLoading?: boolean
  labelMargin?: number
  error?: string
  touched?: boolean
  value?: CharkaPinInputProps['value']
  onChange?: CharkaPinInputProps['onChange']
  onComplete?: CharkaPinInputProps['onComplete']
} & Omit<CharkaPinInputProps, 'children'>

export const PinInput = ({
  gap = 0.5,
  id,
  fields = 4,
  value,
  label,
  autoFocus = true,
  manageFocus = true,
  size = 'md',
  opt = true,
  labelMargin = 2,
  isLoading = false,
  error,
  touched,
  onChange,
  onComplete,
  ...ChakraPinInputProps
}: PinInputProps) => {
  const isInvalid = Boolean(error) && touched

  return (
    <FormControl id={id} isInvalid={isInvalid}>
      {label ? (
        <FormLabel fontSize="sm" color="blackAlpha.800" mb={labelMargin}>
          {label}
        </FormLabel>
      ) : null}
      <ChakraPinInput
        id={id}
        onChange={onChange}
        onComplete={onComplete}
        value={value}
        size={size}
        autoFocus={autoFocus}
        manageFocus={manageFocus}
        otp={opt}
        errorBorderColor="red.600"
        isInvalid={isInvalid}
        {...ChakraPinInputProps}
      >
        {[...Array(fields).keys()].map((_, index) => (
          <PinInputField key={index} mx={gap} />
        ))}
      </ChakraPinInput>
      {isLoading ? <Spinner size={size === 'lg' ? 'sm' : 'xs'} ml={gap} /> : null}
      {isInvalid && (
        <FormErrorMessage>
          <Text color="red.600">{error}</Text>
        </FormErrorMessage>
      )}
    </FormControl>
  )
}
