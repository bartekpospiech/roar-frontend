import { useTranslation } from '@roar/locales'
import { Box, Button, ErrorAlert, Flex, Input, Modal, Text, Tooltip } from '@roar/ui'
import { useState } from 'react'

import { useActivateMobileManager } from '@/hooks'

type ActivateAppUserProps = {
  disabled: boolean
  propertyEmail: string
  uuid: string
  emailUnique?: boolean
  onRevalidate: () => void
}

export const ActivateAppUser = ({
  disabled,
  propertyEmail,
  uuid,
  emailUnique,
  onRevalidate,
}: ActivateAppUserProps): React.JSX.Element => {
  const { t } = useTranslation(['properties', 'translation'])
  const [isOpen, setIsOpen] = useState(false)

  const closeAndRevalidate = () => {
    onRevalidate()
    setIsOpen(false)
  }

  const { handleActivateMobileManager, isPending } = useActivateMobileManager({
    uuid,
    onSuccess: closeAndRevalidate,
    onUnknownError: onRevalidate,
  })

  return (
    <>
      <Tooltip
        content={t('property_details.add_app_user_no_email', { ns: 'properties' })}
        placement="bottom"
        disabled={!disabled}
      >
        <Button
          w="full"
          size="md"
          variant="outline"
          onClick={() => setIsOpen(true)}
          fontWeight={400}
          disabled={disabled}
        >
          {t('property_details.add_app_user', { ns: 'properties' })}
        </Button>
      </Tooltip>
      <Modal
        loading={isPending}
        onClose={() => setIsOpen(false)}
        isOpen={isOpen}
        size="lg"
        title={t('property_details.activate_app_user', { ns: 'properties' })}
        onSaveHandle={handleActivateMobileManager}
        cancel={t('cancel', { ns: 'translation' })}
        save={t('property_details.activate', { ns: 'properties' })}
        saveDisabled={!emailUnique}
      >
        <Flex direction="column">
          <Text mb={5}>{t('property_details.activate_app_user_info', { ns: 'properties' })}</Text>
          <Box maxW="312px">
            <Input
              defaultValue={propertyEmail}
              variant="outline"
              size="md"
              type="email"
              label={t('email', { ns: 'translation' })}
              id="email_app_user"
              data-testid="email_app_user"
              disabled
            />
            {!emailUnique && (
              <ErrorAlert mt={0.5} p={1} fontSize="13px">
                {t('activateMobileManager.email_in_use')}
              </ErrorAlert>
            )}
          </Box>
        </Flex>
      </Modal>
    </>
  )
}
