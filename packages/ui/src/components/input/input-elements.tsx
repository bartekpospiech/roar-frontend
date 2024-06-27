import {
  InputGroup as ChakraInputGroup,
  InputGroupProps as ChakraInputGroupProps,
  InputLeftElement as ChakraInputLeftElement,
  InputLeftElementProps as ChakraInputLeftElementProps,
  InputRightElement as ChakraInputRightElement,
  InputRightElementProps as ChakraInputRightElementProps,
  InputLeftAddon,
  InputRightAddon,
} from '@chakra-ui/react'
import { PropsWithChildren } from 'react'

type InputGroupProps = PropsWithChildren & ChakraInputGroupProps
type InputLeftElementProps = PropsWithChildren & ChakraInputLeftElementProps
type InputRightElementProps = PropsWithChildren & ChakraInputRightElementProps

const InputGroup = ({ children, w, ...ChakraInputGroupProps }: InputGroupProps): JSX.Element => (
  <ChakraInputGroup display="flex" alignItems="center" width={w} maxW="full" {...ChakraInputGroupProps}>
    {children}
  </ChakraInputGroup>
)

const InputRightElement = ({
  children,
  pointerEvents = 'none',
  position = 'relative',
  ...ChakraInputRightElementProps
}: InputRightElementProps): JSX.Element => (
  <ChakraInputRightElement
    position={position}
    display="flex"
    justifyContent="flex-start"
    pointerEvents={pointerEvents}
    mx={2}
    fontSize="sm"
    {...ChakraInputRightElementProps}
  >
    {children}
  </ChakraInputRightElement>
)

const InputLeftElement = ({
  children,
  pointerEvents = 'none',
  position = 'relative',
  ...ChakraInputLeftElementProps
}: InputLeftElementProps): JSX.Element => (
  <ChakraInputLeftElement
    position={position}
    display="flex"
    justifyContent="flex-start"
    pointerEvents={pointerEvents}
    mx={2}
    fontSize="sm"
    {...ChakraInputLeftElementProps}
  >
    {children}
  </ChakraInputLeftElement>
)

export { InputGroup, InputLeftAddon, InputLeftElement, InputRightAddon, InputRightElement }
