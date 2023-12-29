import { ReactNode } from 'react'
import {
  Modal as ChakraModal,
  ModalProps as ChakraModalProps,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  useBreakpointValue,
} from '@chakra-ui/react'

import { Button } from '../button/button'
import { Stack } from '../stack/stack'

type ModalProps = {
  save: string
  cancel: string
  title?: string
  isCentered?: boolean
  isOpen: boolean
  onClose: ChakraModalProps['onClose']
  onSaveHandle: () => void
  children: ReactNode
} & ChakraModalProps

export const Modal = ({
  save,
  cancel,
  isOpen,
  onClose,
  children,
  title,
  size = '4xl',
  isCentered = false,
  onSaveHandle,
  ...ChakraModalProps
}: ModalProps) => {
  const modalSize = useBreakpointValue({ base: 'full', md: 'full', lg: size })
  return (
    <ChakraModal isOpen={isOpen} onClose={onClose} size={modalSize} isCentered={isCentered} {...ChakraModalProps}>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>{title}</ModalHeader>
        <ModalCloseButton />
        <ModalBody>{children}</ModalBody>
        <ModalFooter>
          <Stack direction="row" spacing={6}>
            <Button variant="outline" onClick={onClose}>
              {cancel}
            </Button>
            <Button variant="solid" onClick={onSaveHandle}>
              {save}
            </Button>
          </Stack>
        </ModalFooter>
      </ModalContent>
    </ChakraModal>
  )
}
