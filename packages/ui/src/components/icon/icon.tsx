import { As, Icon as ChakraIcon, IconProps as ChakraIconProps } from '@chakra-ui/react'

type IconProps = {
  icon: As
  size?: number
} & ChakraIconProps

export const Icon = ({ icon, size = 8, ...ChakraIconProps }: IconProps): JSX.Element => (
  <ChakraIcon boxSize={size} as={icon} {...ChakraIconProps} />
)
