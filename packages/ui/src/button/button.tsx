import { ReactNode } from 'react'
import {
  Button as ChakraButton,
  ButtonProps as ChakraButtonProps,
} from '@chakra-ui/react'

type ButtonProps = {
  children: ReactNode
  isDisabled?: boolean
  isLoading?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
  variant?: 'solid' | 'outline' | 'ghost' | 'link'
} & ChakraButtonProps

export const Button = ({
  children,
  isDisabled,
  isLoading,
  size,
  variant,
  ...ChakraButtonProps
}: ButtonProps) => (
  <ChakraButton
    isDisabled={isDisabled}
    isLoading={isLoading}
    size={size}
    variant={variant}
    {...ChakraButtonProps}
  >
    {children}
  </ChakraButton>
)
