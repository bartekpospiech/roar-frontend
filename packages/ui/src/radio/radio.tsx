import { ChangeEvent } from 'react'
import { Radio as ChakraRadio, RadioProps as ChakraRadioProps } from '@chakra-ui/react'

type RadioProps = {
  isChecked?: boolean
  isReadOnly?: boolean
  defaultChecked?: boolean
  name?: string
  label?: string | null
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void
} & ChakraRadioProps

export const Radio = ({
  label,
  isChecked,
  isReadOnly,
  defaultChecked,
  name,
  onChange,
  ...ChakraRadioProps
}: RadioProps) => (
  <ChakraRadio
    isChecked={isChecked}
    isReadOnly={isReadOnly}
    defaultChecked={defaultChecked}
    name={name}
    onChange={onChange}
    {...ChakraRadioProps}
  >
    {label}
  </ChakraRadio>
)
