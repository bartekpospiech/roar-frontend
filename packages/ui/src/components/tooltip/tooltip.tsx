import { Tooltip as ChakraTooltip, TooltipProps as ChakraTooltipProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

type TooltipProps = {
  children: ReactNode
  label: string
  openDelay?: number
  closeDelay?: number
  hasArrow?: boolean
  size?: 'sm' | 'md' | 'lg'
  placement:
    | 'auto'
    | 'auto-start'
    | 'auto-end'
    | 'top'
    | 'top-start'
    | 'top-end'
    | 'right'
    | 'right-start'
    | 'right-end'
    | 'bottom'
    | 'bottom-start'
    | 'bottom-end'
    | 'left'
    | 'left-start'
    | 'left-end'
} & ChakraTooltipProps

export const Tooltip = ({
  children,
  size = 'md',
  openDelay = 300,
  hasArrow = false,
  closeDelay = 300,
  label,
  placement,
  isDisabled,
  ...ChakraTooltipProps
}: TooltipProps): JSX.Element => {
  return (
    <ChakraTooltip
      size={size}
      label={label}
      placement={placement}
      openDelay={openDelay}
      closeDelay={closeDelay}
      hasArrow={hasArrow}
      offset={[0, 2]}
      isDisabled={isDisabled}
      shouldWrapChildren={!isDisabled}
      {...ChakraTooltipProps}
    >
      {children}
    </ChakraTooltip>
  )
}
