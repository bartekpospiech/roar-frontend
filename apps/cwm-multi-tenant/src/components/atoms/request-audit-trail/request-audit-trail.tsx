import { useTranslation } from '@roar/locales'
import { Button, Flex, Heading, Modal, Select, Text } from '@roar/ui'
import { useState } from 'react'

import { priorities } from './request-audit-trail.schema'

export const RequestAuditTrail = () => {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const toggleModal = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      <Button size="md" variant="outline" onClick={toggleModal}>
        {t('auditTrail.request_audit_trail')}
      </Button>
      <Modal
        onClose={() => setIsOpen(false)}
        isOpen={isOpen}
        isCentered
        size="lg"
        onSaveHandle={() => setIsOpen(false)}
        cancel={t('cancel')}
        save={t('auditTrail.create_job')}
        saveDisabled={false}
      >
        <Flex direction="column">
          <Heading size="md" mb={4} color="primary.default">
            {t('auditTrail.request_audit_trail')}
          </Heading>
          <Text mb={5}>{t('auditTrail.following_job_create_info')}</Text>
          <Heading fontSize="sm">{t('auditTrail.reason')}</Heading>
          <Text mb={5}>{t('auditTrail.request_reason')}</Text>
          <Select
            options={priorities}
            name="select_priority"
            id="select_priority"
            label={t('auditTrail.priority')}
            placeholder={t('auditTrail.select_priority')}
            onChange={() => {}}
          />
        </Flex>
      </Modal>
    </>
  )
}
