import { Status } from '@roar/api'
import { ChevronDownIcon } from '@roar/icons'
import { useTranslation } from '@roar/locales'
import { Button, Flex, Menu, Modal, Text } from '@roar/ui'
import { useState } from 'react'

import { requiredPermissions } from '@/app/routes'

import { ProtectedComponent } from '../protected-component/protected-component'

import { reportKeyDialogMap } from './report-key.schema'
import { useReportKey } from './use-report-key'

type ReportKeyProps = {
  uuid: string
  ifMatch: string
  status: Status
  onRevalidate: () => void
}

export const ReportKey = ({ uuid, ifMatch, status, onRevalidate }: ReportKeyProps) => {
  const { t } = useTranslation('keys')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { options, handleSelect, handleConfirm, selectedOption, isPending } = useReportKey({
    uuid,
    ifMatch,
    status,
    onSuccess: () => (setIsModalOpen(false), onRevalidate()),
    onError: () => {},
    onRevalidate,
  })

  const { title, description } = selectedOption ? reportKeyDialogMap(t)[selectedOption] : {}

  return (
    <>
      <ProtectedComponent requiredPermissions={requiredPermissions.REPORT_KEY}>
        <Menu
          options={options}
          positioning={{ sameWidth: true }}
          unsetMinWidth
          onChange={value => (handleSelect(value), setIsModalOpen(true))}
        >
          <Button variant="outline" size="md" w="full">
            {t('report_key')}
            <ChevronDownIcon ml={2} mt={0.5} fill="primary.light" w={5} h={5} />
          </Button>
        </Menu>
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
