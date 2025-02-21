import { useTranslation } from '@roar/locales'
import { Flex, Heading, Input, Modal, Text } from '@roar/ui'
import { Button } from '@roar/ui-v2'
import React, { useState } from 'react'

type ActivateAppUserProps = {
  disabled: boolean
}

export const ActivateAppUser = ({ disabled }: ActivateAppUserProps): JSX.Element => {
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
      <Button size="md" variant="outline" onClick={toggleModal} fontWeight={400} disabled={disabled}>
        {t('property_details.add_app_user', { ns: 'properties' })}
      </Button>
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
            type="email"
            label={t('email', { ns: 'translation' })}
            placeholder="User Input"
            value={email}
            onChange={handleEmailChange}
            id="email_app_user"
          />
        </Flex>
      </Modal>
    </>
  )
}
