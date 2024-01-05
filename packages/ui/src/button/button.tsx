'use client'

import { ReactNode } from 'react'
import { Button as ChakraButton, ButtonProps as ChakraButtonProps } from '@chakra-ui/react'

type ButtonProps = {
  children: ReactNode
  isDisabled?: boolean
  isLoading?: boolean
  size?: 'xs' | 'sm' | 'md' | 'lg'
  variant?: 'solid' | 'outline' | 'ghost' | 'link'
  onClick?: () => void
  loadingText?: string
  leftIcon?: ChakraButtonProps['leftIcon']
  rightIcon?: ChakraButtonProps['rightIcon']
} & ChakraButtonProps

export const Button = ({
  children,
  isDisabled,
  isLoading,
  size,
  variant,
  leftIcon,
  rightIcon,
  onClick,
  loadingText = undefined,
  ...ChakraButtonProps
}: ButtonProps) => (
  <ChakraButton
    isDisabled={isDisabled}
    isLoading={isLoading}
    loadingText={loadingText}
    size={size}
    variant={variant}
    onClick={onClick}
    leftIcon={leftIcon}
    rightIcon={rightIcon}
    {...ChakraButtonProps}
  >
    {children}
  </ChakraButton>
)
