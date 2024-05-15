import { FormControl as ChakraFormControl, FormControlProps as ChakraFormControlProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

type FormControlProps = {
  children: ReactNode
  isDisabled?: boolean
  isInvalid?: boolean
  isReadOnly?: boolean
} & ChakraFormControlProps

export const FormControl = ({
  children,
  isDisabled,
  isInvalid,
  isReadOnly,
  ...ChakraFormControlProps
}: FormControlProps): JSX.Element => (
  <ChakraFormControl isDisabled={isDisabled} isInvalid={isInvalid} isReadOnly={isReadOnly} {...ChakraFormControlProps}>
    {children}
  </ChakraFormControl>
)
