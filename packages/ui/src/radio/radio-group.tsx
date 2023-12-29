import { ReactNode } from 'react'
import { RadioGroup as ChakraRadioGroup, RadioGroupProps as ChakraRadioGroupProps } from '@chakra-ui/react'

type RadioGroupProps = {
  name: string
  children: ReactNode
} & ChakraRadioGroupProps

export const RadioGroup = ({ name, children, ...ChakraRadioGroupProps }: RadioGroupProps) => (
  <ChakraRadioGroup name={name} {...ChakraRadioGroupProps}>
    {children}
  </ChakraRadioGroup>
)
