import { PinInput as ChakraPinInput, PinInputRootProps } from '@chakra-ui/react'
import { EyeClosedIcon, EyeIcon } from '@roar/icons'
import { useState } from 'react'

import { IconButton } from '../button/icon-button'
import { FieldLabel, FieldRoot } from '../field/field'

import { ErrorAlert } from './error-alert'

type PinInputProps = {
  fields: number
  value: string
  onChange: (value: string) => void
  label?: string
  error?: string
  invalid?: boolean
  testId?: string
} & Omit<PinInputRootProps, 'value'>

export const PinInput = ({ fields, label, error, value, onChange, invalid, testId, ...rest }: PinInputProps) => {
  const [mask, setMask] = useState(true)

  const pinInputValue = Array.from({ length: fields }).map((_, index) => value[index] ?? '')

  return (
    <FieldRoot data-testid={testId} invalid={invalid}>
      {label && (
        <FieldLabel fontSize="sm" color="black" fontWeight="semibold">
          {label}
        </FieldLabel>
      )}
      <ChakraPinInput.Root
        mask={mask}
        value={pinInputValue}
        onValueChange={({ valueAsString }) => onChange(valueAsString)}
        {...rest}
      >
        <ChakraPinInput.HiddenInput />
        <ChakraPinInput.Control>
          {Array.from({ length: fields }).map((_, index) => (
            <ChakraPinInput.Input fontSize="md" key={index} index={index} data-testid={`pin-input-${index}`} />
          ))}
        </ChakraPinInput.Control>
        <IconButton
          unstyled
          ml={2.5}
          p={1}
          icon={mask ? <EyeClosedIcon w={6} h={6} /> : <EyeIcon w={6} h={6} mb={1} />}
          onClick={() => setMask(!mask)}
          aria-label="Unmask pin input"
        />
      </ChakraPinInput.Root>
      {invalid && (
        <ErrorAlert fontSize="sm" mt={2}>
          {error}
        </ErrorAlert>
      )}
    </FieldRoot>
  )
}
