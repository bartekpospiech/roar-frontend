import { Dialog, DialogRootProps, Progress } from '@chakra-ui/react'
import { ReactNode } from 'react'

import { Button } from '../button/button'
import { CloseButton } from '../button/close-button'
import { Flex } from '../flex/flex'
import { Portal } from '../portal/portal'

type ModalProps = {
  save: string
  cancel: string
  title?: string
  isOpen: boolean
  loading?: boolean
  size?: 'cover' | 'full' | 'md' | 'lg' | 'xl'
  saveDisabled?: boolean
  onClose: () => void
  onSaveHandle: () => void
  children: ReactNode
  danger?: boolean
} & DialogRootProps

export const Modal = ({
  save,
  cancel,
  isOpen,
  onClose,
  children,
  title,
  loading = false,
  size = 'xl',
  saveDisabled = true,
  onSaveHandle,
  danger,
  ...ChakraModalProps
}: ModalProps): React.JSX.Element => {
  return (
    <Dialog.Root
      size={size}
      open={isOpen}
      lazyMount
      unmountOnExit
      onInteractOutside={onClose}
      {...(ChakraModalProps as DialogRootProps)}
    >
      <Dialog.Trigger />
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content overflow="hidden">
            {loading ? (
              <Progress.Root value={null} colorPalette="blue">
                <Progress.Track>
                  <Progress.Range />
                </Progress.Track>
              </Progress.Root>
            ) : (
              <Dialog.CloseTrigger asChild>
                <CloseButton onClick={onClose} />
              </Dialog.CloseTrigger>
            )}
            <Dialog.Header>{title && <Dialog.Title>{title}</Dialog.Title>}</Dialog.Header>
            <Dialog.Body>{children}</Dialog.Body>
            {!loading && (
              <Dialog.Footer>
                <Flex gap={4}>
                  <Button variant="outline" onClick={onClose} size="md">
                    {cancel}
                  </Button>
                  <Button
                    variant={danger ? 'danger' : 'solid'}
                    onClick={onSaveHandle}
                    size="md"
                    disabled={saveDisabled}
                  >
                    {save}
                  </Button>
                </Flex>
              </Dialog.Footer>
            )}
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}
