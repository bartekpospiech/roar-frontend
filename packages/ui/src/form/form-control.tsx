import { ReactNode } from 'react'
import {
  FormControl as ChakraFormControl,
  FormControlProps as ChakraFormControlProps,
} from '@chakra-ui/react'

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
}: FormControlProps) => (
  <ChakraFormControl
    isDisabled={isDisabled}
    isInvalid={isInvalid}
    isReadOnly={isReadOnly}
    {...ChakraFormControlProps}
  >
    {children}
  </ChakraFormControl>
)
