import { Status } from '@roar/api'
import { ChevronDownIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Box, Button, Flex, Menu, Modal, Text, Tooltip } from '@roar/ui'
import { useState } from 'react'

import { requiredPermissions } from '@/app/routes'

import { ProtectedComponent } from '../protected-component/protected-component'

import { reportKeyDialogMap } from './report-key.schema'
import { useReportKey } from './use-report-key'

type ReportKeyProps = {
  uuid: string
  ifMatch: string
  status: Status
  managedByTenant?: boolean
  onRevalidate: () => void
}

export const ReportKey = ({ uuid, ifMatch, status, onRevalidate, managedByTenant }: ReportKeyProps) => {
  const { t } = useTranslation('keys')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { options, handleSelect, handleConfirm, selectedOption, isPending } = useReportKey({
    managedByTenant,
    uuid,
    ifMatch,
    status,
    onSuccess: () => (setIsModalOpen(false), onRevalidate()),
    onError: () => {},
    onAlreadyModified: () => (setIsModalOpen(false), onRevalidate()),
  })

  const { title, description } = selectedOption ? reportKeyDialogMap(t)[selectedOption] : {}

  return (
    <>
      <ProtectedComponent requiredPermissions={requiredPermissions.REPORT_KEY}>
        <Tooltip
          content={t('key_managed_by_tenant')}
          placement="bottom"
          disabled={!(options.length === 0 && managedByTenant)}
        >
          <Box>
            <Menu
              options={options}
              positioning={{ sameWidth: true }}
              unsetMinWidth
              onChange={value => (handleSelect(value), setIsModalOpen(true))}
            >
              <Button variant="outline" size="md" w="full" disabled={options.length === 0 && managedByTenant}>
                {t('report_key')}
                <ChevronDownIcon ml={2} mt={0.5} fill="primary.light" w={5} h={5} />
              </Button>
            </Menu>
          </Box>
        </Tooltip>
      </ProtectedComponent>
      <Modal
        title={title}
        onClose={() => setIsModalOpen(false)}
        onSaveHandle={handleConfirm}
        isOpen={isModalOpen}
        isCentered
        size="lg"
        cancel={t('cancel')}
        save={t('report')}
        saveDisabled={false}
        loading={isPending}
      >
        <Flex direction="column">
          <Text mb={5}>{description}</Text>
        </Flex>
      </Modal>
    </>
  )
}
