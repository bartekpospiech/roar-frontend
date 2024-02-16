import {
  Drawer as ChakraDrawer,
  DrawerProps as ChakraDrawerProps,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
} from '@chakra-ui/react'
import { ReactNode } from 'react'

type DrawerProps = {
  children: ReactNode
  isOpen: boolean
  header?: string
  finalFocusRef?: React.RefObject<HTMLElement>
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  onClose: () => void
} & ChakraDrawerProps

export const Drawer = ({
  children,
  header,
  isOpen,
  finalFocusRef,
  onClose,
  size = 'md',
  ...ChakraDrawerProps
}: DrawerProps) => {
  return (
    <ChakraDrawer isOpen={isOpen} onClose={onClose} finalFocusRef={finalFocusRef} size={size} {...ChakraDrawerProps}>
      <DrawerOverlay />
      <DrawerCloseButton />
      <DrawerContent>
        {header && <DrawerHeader>{header}</DrawerHeader>}
        <DrawerCloseButton />
        <DrawerBody>{children}</DrawerBody>
      </DrawerContent>
    </ChakraDrawer>
  )
}
