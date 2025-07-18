import { Spinner as ChakraSpinner, SpinnerProps as ChakraSpinnerProps } from '@chakra-ui/react'

export const Spinner = ({
  size,
  animationDuration = '0.75s',
  color = 'blackAlpha.800',
  ...props
}: ChakraSpinnerProps) => (
  <ChakraSpinner data-testid="spinner" size={size} animationDuration={animationDuration} color={color} {...props} />
)
