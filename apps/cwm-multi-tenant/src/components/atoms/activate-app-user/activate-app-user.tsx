import { useTranslation } from '@roar/locales'
import { Button, Flex, Heading, Input, Modal, Text } from '@roar/ui'
import React, { useState } from 'react'

export const ActivateAppUser = (): JSX.Element => {
  const { t } = useTranslation()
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
      <Button size="md" variant="outline" onClick={toggleModal}>
        {t('property_details.add_app_user')}
      </Button>
      <Modal
        onClose={() => setIsOpen(false)}
        isOpen={isOpen}
        isCentered
        size="xl"
        onSaveHandle={() => setIsOpen(false)}
        cancel={t('cancel')}
        save={t('property_details.activate')}
        saveDisabled={!isEmailValid}
      >
        <Flex direction="column">
          <Heading size="md" mb={4} color="primary.default">
            {t('property_details.activate_app_user')}
          </Heading>
          <Text mb={5}>{t('property_details.activate_app_user_info')}</Text>
          <Input
            type="email"
            label={t('email')}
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
