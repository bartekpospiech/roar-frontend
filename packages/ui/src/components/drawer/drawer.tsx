import { Drawer as ChakraDrawer, DrawerRootProps } from '@chakra-ui/react'
import { ReactNode } from 'react'

import { CloseButton } from '../button/close-button'

type DrawerProps = {
  header: string
  id: string
  open: boolean
  finalFocusRef?: React.RefObject<HTMLElement>
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  onClose: () => void
  children: ReactNode
} & DrawerRootProps

export const Drawer = ({ header, children, open, onOpenChange, onClose, ...DrawerRootProps }: DrawerProps) => (
  <ChakraDrawer.Root open={open} onOpenChange={onOpenChange} {...DrawerRootProps}>
    <ChakraDrawer.Trigger />
    <ChakraDrawer.Positioner>
      <ChakraDrawer.Content>
        <ChakraDrawer.CloseTrigger asChild>
          <CloseButton onClick={onClose} data-testid="close-trigger" />
        </ChakraDrawer.CloseTrigger>
        {header && (
          <ChakraDrawer.Header>
            <ChakraDrawer.Title>{header}</ChakraDrawer.Title>
          </ChakraDrawer.Header>
        )}
        <ChakraDrawer.Body>{children}</ChakraDrawer.Body>
      </ChakraDrawer.Content>
    </ChakraDrawer.Positioner>
    <ChakraDrawer.Backdrop />
  </ChakraDrawer.Root>
)
