import { useTranslation } from '@roar/locales'
import { Flex, Heading, Modal, Text, useControllableState } from '@roar/ui'
import { Button } from '@roar/ui-v2'

type ConfirmationModalProps = {
  onSaveHandle: () => void
  exitEditMode: () => void
  isDirty: boolean
}

export const ConfirmationModal = ({ onSaveHandle, exitEditMode, isDirty }: ConfirmationModalProps) => {
  const { t } = useTranslation('translation')
  const [isModalOpen, setIsModalOpen] = useControllableState({
    defaultValue: false,
  })
  const handleCancelClick = () => (isDirty ? setIsModalOpen(true) : exitEditMode())
  return (
    <>
      <Button variant="outline" size="sm" px={5} onClick={handleCancelClick}>
        {t('cancel', { ns: 'translation' })}
      </Button>
      <Modal
        onClose={() => setIsModalOpen(false)}
        isOpen={isModalOpen}
        isCentered
        size="lg"
        onSaveHandle={onSaveHandle}
        cancel={t('cancel')}
        save={t('modal_leave_page')}
        saveDisabled={false}
      >
        <Flex direction="column">
          <Heading size="md" mb={4} color="primary.default">
            {t('confirmation_modal_title')}
          </Heading>
          <Text mb={5}>{t('confirmation_modal_description')}</Text>
        </Flex>
      </Modal>
    </>
  )
}
