import {
  Popover as ChakraPopover,
  PopoverProps as ChakraPopoverProps,
  PopoverArrow,
  PopoverBody,
  PopoverCloseButton,
  PopoverContent,
  PopoverHeader,
  PopoverTrigger,
} from '@chakra-ui/react'
import { ReactNode } from 'react'

type PopoverProps = {
  children: ReactNode
  buttonTrigger: ReactNode
  isClose?: boolean
  isHeader?: boolean
  isFooter?: boolean
  hasArrow?: boolean
  size?: 'sm' | 'md'
  variant?: 'base' | 'dark'
  header?: ReactNode | string
  footer?: ReactNode | string
  contentMargin?: number | string
} & ChakraPopoverProps

export const Popover = ({
  children,
  buttonTrigger,
  isClose = false,
  hasArrow = true,
  isHeader = false,
  size = 'md',
  header = null,
  variant = 'base',
  contentMargin = 0,
  ...ChakraPopoverProps
}: PopoverProps) => {
  return (
    <ChakraPopover size={size} variant={variant} {...ChakraPopoverProps}>
      <PopoverTrigger>{buttonTrigger}</PopoverTrigger>
      <PopoverContent m={contentMargin}>
        {hasArrow && <PopoverArrow />}
        {isHeader && <PopoverHeader>{header}</PopoverHeader>}
        {isClose && <PopoverCloseButton />}
        <PopoverBody>{children}</PopoverBody>
      </PopoverContent>
    </ChakraPopover>
  )
}
