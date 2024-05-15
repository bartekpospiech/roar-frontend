import {
  Modal as ChakraModal,
  ModalProps as ChakraModalProps,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Progress,
  useBreakpointValue,
} from '@chakra-ui/react'
import { ReactNode } from 'react'

import { Button } from '../button/button'
import { Stack } from '../stack/stack'

type ModalProps = {
  save: string
  cancel: string
  title?: string
  isCentered?: boolean
  loading?: boolean
  isOpen: boolean
  saveDisabled?: boolean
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
  loading = false,
  size = '4xl',
  saveDisabled = true,
  isCentered = false,
  onSaveHandle,
  ...ChakraModalProps
}: ModalProps): JSX.Element => {
  const modalSize = useBreakpointValue({ base: 'full', md: size })
  return (
    <ChakraModal isOpen={isOpen} onClose={onClose} size={modalSize} isCentered={isCentered} {...ChakraModalProps}>
      <ModalOverlay />
      <ModalContent pos="relative" overflow="hidden">
        {loading && (
          <Progress
            size="md"
            isIndeterminate
            isAnimated
            pos="absolute"
            w="full"
            top={0}
            left={0}
            colorScheme="brand"
            variant="overlay"
            value={75}
          />
        )}
        {title && <ModalHeader>{title}</ModalHeader>}
        {!loading && <ModalCloseButton />}
        <ModalBody>{children}</ModalBody>
        {!loading && (
          <ModalFooter mt={2}>
            <Stack direction="row" spacing={6}>
              <Button variant="outline" onClick={onClose} size="md">
                {cancel}
              </Button>
              <Button variant="solid" onClick={onSaveHandle} size="md" isDisabled={saveDisabled}>
                {save}
              </Button>
            </Stack>
          </ModalFooter>
        )}
      </ModalContent>
    </ChakraModal>
  )
}
