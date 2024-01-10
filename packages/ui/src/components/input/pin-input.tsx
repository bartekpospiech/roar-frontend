import {
  PinInput as ChakraPinInput,
  PinInputProps as CharkaPinInputProps,
  FormControl,
  FormErrorMessage,
  FormLabel,
  PinInputField,
  useBoolean,
} from '@chakra-ui/react'
import { EyeIcon } from '@roar/icons'

import { IconButton } from '../button/icon-button'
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
  gap = 1,
  id,
  fields = 4,
  value,
  label,
  autoFocus = true,
  manageFocus = true,
  size = 'md',
  opt = true,
  labelMargin = 2,
  error,
  touched,
  onChange,
  onComplete,
  ...ChakraPinInputProps
}: PinInputProps) => {
  const isInvalid = Boolean(error) && touched
  const [mask, setMask] = useBoolean(true)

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
        mask={mask}
        {...ChakraPinInputProps}
      >
        {[...Array(fields).keys()].map((_, index) => (
          <PinInputField
            key={index}
            mx={gap}
            sx={{
              '::-ms-reveal': {
                display: 'none',
              },
            }}
          />
        ))}
      </ChakraPinInput>
      <IconButton
        icon={<EyeIcon color="blackAlpha.900" h={5} w={5} />}
        onClick={setMask.toggle}
        variant="ghost"
        size="xs"
        aria-label="Unmask pin input"
        ml={1}
      />
      {isInvalid && (
        <FormErrorMessage>
          <Text color="red.600">{error}</Text>
        </FormErrorMessage>
      )}
    </FormControl>
  )
}
