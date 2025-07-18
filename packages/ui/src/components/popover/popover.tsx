import { Popover as ChakraPopover, PopoverRootProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

import { Portal } from '../portal/portal'

export interface PopoverProps extends PopoverRootProps {
  children: ReactNode
  buttonTrigger: ReactNode
  testId?: string
  isContentTitle?: boolean
  isClose?: boolean
  hasArrow?: boolean
  header?: ReactNode | string
  size?: 'sm' | 'md'
  variant?: 'base' | 'dark'
  contentMargin?: number | string
}

export const Popover = (props: PopoverProps) => {
  const {
    children,
    buttonTrigger,
    testId,
    isClose = false,
    hasArrow = true,
    isContentTitle = false,
    size = 'md',
    variant = 'base',
    header,
    contentMargin = 0,
    ...rest
  } = props
  return (
    <ChakraPopover.Root size={size} variant={variant} {...rest}>
      <ChakraPopover.Trigger asChild data-test-id={testId}>
        {buttonTrigger}
      </ChakraPopover.Trigger>
      <Portal>
        <ChakraPopover.Positioner>
          <ChakraPopover.Content m={contentMargin}>
            {isClose && <ChakraPopover.CloseTrigger />}
            {hasArrow && <ChakraPopover.Arrow />}
            <ChakraPopover.Body>
              {isContentTitle && <ChakraPopover.Title fontWeight="medium">{header}</ChakraPopover.Title>}
              {children}
            </ChakraPopover.Body>
          </ChakraPopover.Content>
        </ChakraPopover.Positioner>
      </Portal>
    </ChakraPopover.Root>
  )
}
