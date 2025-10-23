import { useTranslation } from '@roar/locales'
import { Button, Flex, Modal, Text } from '@roar/ui'

type ConfirmationModalProps = {
  onLeavePage: () => void
  onKeepEditing: () => void
  onOpenChange: (open: boolean) => void
  isOpen: boolean
  isDirty: boolean
}

export const ConfirmationModal = ({
  onLeavePage,
  onKeepEditing,
  onOpenChange,
  isOpen,
  isDirty,
}: ConfirmationModalProps) => {
  const { t } = useTranslation('translation')
  const handleCancelClick = () => (isDirty ? onOpenChange(true) : onLeavePage())

  return (
    <>
      <Button variant="outline" size="sm" px={5} onClick={handleCancelClick}>
        {t('cancel', { ns: 'translation' })}
      </Button>
      <Modal
        title={t('confirmation_modal_title')}
        onClose={() => (onOpenChange(false), onKeepEditing())}
        isOpen={isOpen}
        isCentered
        size="lg"
        onSaveHandle={onLeavePage}
        cancel={t('modal_keep_editing')}
        save={t('modal_leave_page')}
        saveDisabled={false}
        data-testid="confirmation-modal"
      >
        <Flex direction="column">
          <Text mb={5}>{t('confirmation_modal_description')}</Text>
        </Flex>
      </Modal>
    </>
  )
}
