import {
  Popover as ChakraPopover,
  PopoverProps as ChakraPopoverProps,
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
  size?: 'sm' | 'md'
  header?: ReactNode | string
  footer?: ReactNode | string
  contentTopMargin?: number | string
} & ChakraPopoverProps

export const Popover = ({
  children,
  buttonTrigger,
  isClose = false,
  isHeader = false,
  size = 'md',
  header = null,
  contentTopMargin = 0,
}: PopoverProps) => {
  return (
    <ChakraPopover size={size}>
      <PopoverTrigger>{buttonTrigger}</PopoverTrigger>
      <PopoverContent mt={contentTopMargin}>
        {isHeader && <PopoverHeader>{header}</PopoverHeader>}
        {isClose && <PopoverCloseButton />}
        <PopoverBody>{children}</PopoverBody>
      </PopoverContent>
    </ChakraPopover>
  )
}
