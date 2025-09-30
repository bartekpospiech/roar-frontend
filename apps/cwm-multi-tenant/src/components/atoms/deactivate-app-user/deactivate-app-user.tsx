import { useTranslation } from '@roar/locales'
import { Box, Button, Modal, Text, Tooltip } from '@roar/ui'
import { useState } from 'react'

import { useDeactivateMobileManager } from '@/hooks'

type DeactivateAppUser = {
  uuid: string
  tenantId: string
  disabled: boolean
  propertyEmail: string
  onRevalidate: () => void
}

export const DeactivateAppUser = ({
  uuid,
  tenantId,
  disabled,
  propertyEmail,
  onRevalidate,
}: DeactivateAppUser): React.JSX.Element => {
  const { t } = useTranslation(['properties', 'translation'])
  const [isOpen, setIsOpen] = useState(false)

  const closeAndRevalidate = () => {
    onRevalidate()
    setIsOpen(false)
  }

  const { handleDeactivateMobileManager, isPending } = useDeactivateMobileManager({
    uuid,
    onSuccess: closeAndRevalidate,
    onError: onRevalidate,
  })

  return (
    <>
      <Tooltip
        content={t('property_details.deactivate_managed_by_tenant', { ns: 'properties' })}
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
          {t('property_details.deactivate_app_user', { ns: 'properties' })}
        </Button>
      </Tooltip>
      <Modal
        loading={isPending}
        onClose={() => setIsOpen(false)}
        isOpen={isOpen}
        size="lg"
        title={t('property_details.deactivate_title', { ns: 'properties' })}
        cancel={t('cancel', { ns: 'translation' })}
        save={t('property_details.deactivate', { ns: 'properties' })}
        onSaveHandle={() => handleDeactivateMobileManager(tenantId)}
        saveDisabled={false}
        danger
      >
        <Box>
          <Text mb={5}>
            {t('property_details.deactivate_description', { ns: 'properties' })}{' '}
            <Text color="brand.600">{propertyEmail}</Text>
          </Text>
          <Text>{t('property_details.deactivate_no_access_info')}</Text>
        </Box>
      </Modal>
    </>
  )
}
