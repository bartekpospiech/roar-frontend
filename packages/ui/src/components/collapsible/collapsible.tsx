import {
  Collapsible as ChakraCollapsible,
  type CollapsibleContentProps,
  type CollapsibleTriggerProps,
} from '@chakra-ui/react'
import { forwardRef } from 'react'

type CustomTriggerProps = CollapsibleTriggerProps & {
  asChild?: boolean
  children?: React.ReactNode
}

export const CollapsibleRoot = ChakraCollapsible.Root

export const CollapsibleTrigger = forwardRef<HTMLButtonElement, CustomTriggerProps>(({ children, ...props }, ref) => (
  <ChakraCollapsible.Trigger {...props} ref={ref}>
    {children}
  </ChakraCollapsible.Trigger>
))

export const CollapsibleContent = forwardRef<HTMLDivElement, CollapsibleContentProps>(({ children, ...props }, ref) => (
  <ChakraCollapsible.Content {...props} ref={ref}>
    {children}
  </ChakraCollapsible.Content>
))
