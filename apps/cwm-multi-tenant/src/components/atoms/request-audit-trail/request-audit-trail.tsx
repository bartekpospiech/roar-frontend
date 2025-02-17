import { useTranslation } from '@roar/locales'
import { Flex, Heading, Modal, Select, Text } from '@roar/ui'
import { Button } from '@roar/ui-v2'
import { useState } from 'react'

import { priorities } from './request-audit-trail.schema'

export const RequestAuditTrail = (): JSX.Element => {
  const { t } = useTranslation(['cylinders', 'translation'])
  const [isOpen, setIsOpen] = useState(false)
  const toggleModal = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      <Button size="md" variant="outline" onClick={toggleModal}>
        {t('auditTrail.request_audit_trail', { ns: 'cylinders' })}
      </Button>
      <Modal
        onClose={() => setIsOpen(false)}
        isOpen={isOpen}
        isCentered
        size="lg"
        onSaveHandle={() => setIsOpen(false)}
        cancel={t('cancel', { ns: 'translation' })}
        save={t('auditTrail.create_job', { ns: 'cylinders' })}
        saveDisabled={false}
      >
        <Flex direction="column">
          <Heading size="md" mb={4} color="primary.default">
            {t('auditTrail.request_audit_trail', { ns: 'cylinders' })}
          </Heading>
          <Text mb={5}>{t('auditTrail.following_job_create_info', { ns: 'cylinders' })}</Text>
          <Heading fontSize="sm">{t('auditTrail.reason', { ns: 'cylinders' })}</Heading>
          <Text mb={5}>{t('auditTrail.request_reason', { ns: 'cylinders' })}</Text>
          <Select
            options={priorities}
            name="select_priority"
            id="select_priority"
            label={t('auditTrail.priority', { ns: 'cylinders' })}
            placeholder={t('auditTrail.select_priority', { ns: 'cylinders' })}
            onChange={() => {}}
          />
        </Flex>
      </Modal>
    </>
  )
}
