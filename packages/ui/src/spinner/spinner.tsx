import {
  Spinner as ChakraSpinner,
  SpinnerProps as ChakraSpinnerProps,
} from '@chakra-ui/react'

export const Spinner = ({
  speed = '0.75s',
  colorScheme = 'teal',
  ...ChakraSpinnerProps
}: ChakraSpinnerProps) => (
  <ChakraSpinner
    speed={speed}
    colorScheme={colorScheme}
    {...ChakraSpinnerProps}
  />
)
