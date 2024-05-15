import { Spinner as ChakraSpinner, SpinnerProps as ChakraSpinnerProps } from '@chakra-ui/react'

export const Spinner = ({
  speed = '0.75s',
  colorScheme = 'brand',
  size,
  ...ChakraSpinnerProps
}: ChakraSpinnerProps): JSX.Element => (
  <ChakraSpinner speed={speed} colorScheme={colorScheme} size={size} {...ChakraSpinnerProps} />
)
