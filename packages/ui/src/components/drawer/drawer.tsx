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

type DrawerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'

type DrawerProps = {
  children: ReactNode
  id: string
  isOpen: boolean
  header?: string
  finalFocusRef?: React.RefObject<HTMLElement>
  size?: DrawerSize | DrawerSize[]
  onClose: () => void
} & ChakraDrawerProps

export const Drawer = ({
  id,
  children,
  header,
  isOpen,
  finalFocusRef,
  onClose,
  size = 'md',
  ...ChakraDrawerProps
}: DrawerProps): JSX.Element => {
  return (
    <ChakraDrawer
      id={id}
      isOpen={isOpen}
      onClose={onClose}
      finalFocusRef={finalFocusRef}
      size={size}
      blockScrollOnMount
      {...ChakraDrawerProps}
    >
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
