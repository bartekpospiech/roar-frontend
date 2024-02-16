import {
  InputGroup as ChakraInputGroup,
  InputGroupProps as ChakraInputGroupProps,
  InputLeftElement as ChakraInputLeftElement,
  InputRightElement as ChakraInputRightElement,
  InputRightElementProps as ChakraInputRightElementProps,
  InputLeftAddon,
  InputRightAddon,
} from '@chakra-ui/react'
import { PropsWithChildren } from 'react'

type InputGroupProps = PropsWithChildren & ChakraInputGroupProps
type InputRightElementProps = PropsWithChildren & ChakraInputRightElementProps

const InputGroup = ({ children, w, ...ChakraInputGroupProps }: InputGroupProps) => (
  <ChakraInputGroup display="flex" alignItems="center" width={w} maxW="full" {...ChakraInputGroupProps}>
    {children}
  </ChakraInputGroup>
)

const InputRightElement = ({ children, ...ChakraInputRightElementProps }: InputRightElementProps) => (
  <ChakraInputRightElement
    position="relative"
    display="flex"
    justifyContent="flex-start"
    pointerEvents="none"
    mx={2}
    fontSize="sm"
    {...ChakraInputRightElementProps}
  >
    {children}
  </ChakraInputRightElement>
)

const InputLeftElement = ({ children }: PropsWithChildren) => (
  <ChakraInputLeftElement
    position="relative"
    display="flex"
    justifyContent="flex-start"
    pointerEvents="none"
    mx={2}
    fontSize="sm"
  >
    {children}
  </ChakraInputLeftElement>
)

export { InputGroup, InputLeftAddon, InputLeftElement, InputRightAddon, InputRightElement }
