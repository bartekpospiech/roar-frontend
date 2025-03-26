import { ExclamationTriangle } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Flex, Heading, Input, Modal, Text, Tooltip } from '@roar/ui'
import { Button } from '@roar/ui-v2'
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
}: ActivateAppUserProps): JSX.Element => {
  const { t } = useTranslation(['properties', 'translation'])
  const [isOpen, setIsOpen] = useState(false)

  const closeAndRevalidate = () => {
    onRevalidate()
    setIsOpen(false)
  }

  const { handleActivateMobileManager, isPending } = useActivateMobileManager({
    uuid,
    onSuccess: closeAndRevalidate,
    onAlreadyActivated: closeAndRevalidate,
    onUnknownError: onRevalidate,
  })

  return (
    <>
      <Tooltip
        label={t('property_details.add_app_user_error', { ns: 'properties' })}
        placement="bottom"
        isDisabled={!disabled}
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
        isCentered
        size="xl"
        onSaveHandle={handleActivateMobileManager}
        cancel={t('cancel', { ns: 'translation' })}
        save={t('property_details.activate', { ns: 'properties' })}
        saveDisabled={!emailUnique}
      >
        <Flex direction="column">
          <Heading size="md" mb={4} color="primary.default">
            {t('property_details.activate_app_user', { ns: 'properties' })}
          </Heading>
          <Text mb={5}>{t('property_details.activate_app_user_info', { ns: 'properties' })}</Text>
          <Box maxW="312px">
            <Input
              defaultValue={propertyEmail}
              variant="outline"
              size="md"
              type="email"
              label={t('email', { ns: 'translation' })}
              id="email_app_user"
              disabled
            />
            {!emailUnique && (
              <Box
                mt="2px"
                color="red.700"
                borderWidth="1px"
                borderColor="red.200"
                borderRadius="2px"
                bg="red.100"
                display="flex"
                alignItems="center"
                gap="4px"
                p="4px"
                fontSize="13px"
              >
                <ExclamationTriangle color="error" w="20px" h="20px" />
                {t('activateMobileManager.email_in_use')}
              </Box>
            )}
          </Box>
        </Flex>
      </Modal>
    </>
  )
}
