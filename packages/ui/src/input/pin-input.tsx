import { PinInput as ChakraPinInput, PinInputProps as CharkaPinInputProps, PinInputField } from '@chakra-ui/react'

type PinInputProps = {
  gap?: number
  fields?: number
  id: string
  size?: 'lg' | 'md' | 'sm' | 'xs'
  autoFocus?: boolean
  manageFocus?: boolean
  value?: CharkaPinInputProps['value']
  onChange?: CharkaPinInputProps['onChange']
  onComplete?: CharkaPinInputProps['onComplete']
} & Omit<CharkaPinInputProps, 'children'>

export const PinInput = ({
  gap = 1,
  id,
  fields = 4,
  value,
  autoFocus = true,
  manageFocus = true,
  size = 'md',
  onChange,
  onComplete,
  ...ChakraPinInputProps
}: PinInputProps) => (
  <ChakraPinInput
    id={id}
    onChange={onChange}
    onComplete={onComplete}
    value={value}
    size={size}
    autoFocus={autoFocus}
    manageFocus={manageFocus}
    {...ChakraPinInputProps}
  >
    <>
      {[...Array(fields).keys()].map((_, index) => (
        <PinInputField key={index} mx={gap} />
      ))}
    </>
  </ChakraPinInput>
)
