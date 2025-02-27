import { useTranslation } from '@roar/locales'
import { Flex, Heading, Input, Modal, Text, Tooltip } from '@roar/ui'
import { Button } from '@roar/ui-v2'
import React, { useState } from 'react'

type ActivateAppUserProps = {
  disabled: boolean
  propertyEmail: string
}

export const ActivateAppUser = ({
  disabled,
  propertyEmail = 'bartosz.pospiech@assaabloy.com',
}: ActivateAppUserProps): JSX.Element => {
  const { t } = useTranslation(['properties', 'translation'])
  const [isOpen, setIsOpen] = useState(false)
  const [email, setEmail] = useState('')
  const toggleModal = () => {
    setIsOpen(!isOpen)
  }

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value)
  }

  const isEmailValid = email.includes('@') && email.includes('.')
  return (
    <>
      <Tooltip label={t('property_details.add_app_user_error', { ns: 'properties' })} placement="bottom">
        <Button size="md" variant="outline" onClick={toggleModal} fontWeight={400} disabled={disabled}>
          {t('property_details.add_app_user', { ns: 'properties' })}
        </Button>
      </Tooltip>
      <Modal
        onClose={() => setIsOpen(false)}
        isOpen={isOpen}
        isCentered
        size="xl"
        onSaveHandle={() => setIsOpen(false)}
        cancel={t('cancel', { ns: 'translation' })}
        save={t('property_details.activate', { ns: 'properties' })}
        saveDisabled={!isEmailValid}
      >
        <Flex direction="column">
          <Heading size="md" mb={4} color="primary.default">
            {t('property_details.activate_app_user', { ns: 'properties' })}
          </Heading>
          <Text mb={5}>{t('property_details.activate_app_user_info', { ns: 'properties' })}</Text>
          <Input
            defaultValue={propertyEmail}
            type="email"
            label={t('email', { ns: 'translation' })}
            placeholder="User Input"
            onChange={handleEmailChange}
            id="email_app_user"
          />
        </Flex>
      </Modal>
    </>
  )
}
