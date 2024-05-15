import { RadioGroup as ChakraRadioGroup, RadioGroupProps as ChakraRadioGroupProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

type RadioGroupProps = {
  name: string
  children: ReactNode
} & ChakraRadioGroupProps

export const RadioGroup = ({ name, children, ...ChakraRadioGroupProps }: RadioGroupProps): JSX.Element => (
  <ChakraRadioGroup name={name} {...ChakraRadioGroupProps}>
    {children}
  </ChakraRadioGroup>
)
